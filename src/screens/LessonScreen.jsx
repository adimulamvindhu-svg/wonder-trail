import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Lightbulb, Sparkles } from 'lucide-react';
import { TOPIC_MAP } from '../data/topics.js';
import AudioButton from '../components/AudioButton.jsx';
import {
  ENCOURAGING_CORRECT_MESSAGES,
  ENCOURAGING_RETRY_MESSAGES,
  playSfx,
} from '../utils/audio.js';

function shuffleDeterministic(list, seed) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = (seed * 7 + i * 3) % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function LessonScreen({
  level,
  autoRead,
  soundEnabled,
  isSpeaking,
  onSpeak,
  onStopSpeak,
  onBackToTrail,
  onFinishLevel,
  onActivityChange,
  onRecordEffort,
}) {
  const topic = TOPIC_MAP[level.topic];
  const [stepIdx, setStepIdx] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [status, setStatus] = useState('idle'); // 'idle' | 'correct' | 'retry'
  const [feedbackText, setFeedbackText] = useState('');
  const [showHintBox, setShowHintBox] = useState(false);

  // Level-wide effort trackers (celebrating curiosity & brave tries!)
  const [retries, setRetries] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);

  // Matching mini-game state
  const [matchLeft, setMatchLeft] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [mismatchPair, setMismatchPair] = useState(null);

  const activity = level.activities[stepIdx];
  const totalSteps = level.activities.length;
  const pct = Math.round(((stepIdx + (status === 'correct' ? 1 : 0)) / totalSteps) * 100);

  const rightTiles = useMemo(() => {
    if (activity?.type !== 'match') return [];
    return shuffleDeterministic(
      activity.pairs.map((p) => ({ id: p.id, label: p.rightLabel })),
      level.id + stepIdx
    );
  }, [activity, level.id, stepIdx]);

  // Reset per-level state when level changes
  useEffect(() => {
    setStepIdx(0);
    setRetries(0);
    setHintsUsed(0);
    resetStep();
  }, [level.id]);

  // Notify parent (for Pip AI guide context) & auto-read question
  useEffect(() => {
    if (onActivityChange) onActivityChange(activity);
    if (autoRead && activity) {
      const textToRead =
        activity.type === 'learn'
          ? activity.spokenText || `${activity.title}. ${activity.text}`
          : activity.prompt;
      const timer = setTimeout(() => {
        onSpeak(textToRead);
      }, 280);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [level.id, stepIdx]);

  function resetStep() {
    setSelectedId(null);
    setStatus('idle');
    setFeedbackText('');
    setShowHintBox(false);
    setMatchLeft(null);
    setMatchedIds([]);
    setMismatchPair(null);
  }

  function handleReadCurrent() {
    if (!activity) return;
    const text =
      activity.type === 'learn'
        ? activity.spokenText || `${activity.title}. ${activity.text}`
        : activity.prompt;
    onSpeak(text);
  }

  function handleHint() {
    playSfx('hint', soundEnabled);
    setShowHintBox(true);
    setHintsUsed((h) => h + 1);
    if (onRecordEffort) onRecordEffort({ hints: 1 });
    if (activity?.hint) {
      onSpeak(`Here is a clue! ${activity.hint}`);
    }
  }

  function handleOptionTap(option) {
    if (status === 'correct') return;
    setSelectedId(option.id);

    if (option.isCorrect) {
      playSfx('correct', soundEnabled);
      const cheer = ENCOURAGING_CORRECT_MESSAGES[(level.id + stepIdx) % ENCOURAGING_CORRECT_MESSAGES.length];
      setStatus('correct');
      setFeedbackText(`${cheer} ${activity.explanation || ''}`);
      if (onRecordEffort) onRecordEffort({ answered: 1 });
      onSpeak(`${cheer} ${activity.explanation || ''}`);
    } else {
      playSfx('retry', soundEnabled);
      const gentle = ENCOURAGING_RETRY_MESSAGES[(retries + stepIdx) % ENCOURAGING_RETRY_MESSAGES.length];
      setStatus('retry');
      setRetries((r) => r + 1);
      setShowHintBox(true);
      setFeedbackText(`${gentle} ${activity.hint || ''}`);
      if (onRecordEffort) onRecordEffort({ retries: 1 });
      onSpeak(`${gentle} ${activity.hint || ''}`);
    }
  }

  function handleMatchLeftTap(id) {
    if (matchedIds.includes(id) || status === 'correct') return;
    playSfx('tap', soundEnabled);
    setMatchLeft(id);
    setMismatchPair(null);
  }

  function handleMatchRightTap(rightId) {
    if (!matchLeft || matchedIds.includes(rightId) || status === 'correct') return;
    if (matchLeft === rightId) {
      playSfx('star', soundEnabled);
      const nextMatched = [...matchedIds, rightId];
      setMatchedIds(nextMatched);
      setMatchLeft(null);
      setMismatchPair(null);
      if (nextMatched.length === activity.pairs.length) {
        playSfx('correct', soundEnabled);
        setStatus('correct');
        setFeedbackText(activity.explanation || 'Awesome matching!');
        if (onRecordEffort) onRecordEffort({ answered: 1 });
        onSpeak(`Awesome matching! ${activity.explanation || ''}`);
      }
    } else {
      playSfx('retry', soundEnabled);
      setMismatchPair(rightId);
      setRetries((r) => r + 1);
      setShowHintBox(true);
      setFeedbackText("Almost! Try pairing that friend with a different card—you've got this!");
      if (onRecordEffort) onRecordEffort({ retries: 1 });
      setTimeout(() => {
        setMismatchPair(null);
        setMatchLeft(null);
      }, 650);
    }
  }

  function handleNext() {
    onStopSpeak();
    if (stepIdx < totalSteps - 1) {
      setStepIdx((i) => i + 1);
      resetStep();
    } else {
      // Never punish kids with 0 or 1 star if they tried hard — reward effort generously!
      const stars = retries <= 2 ? 3 : retries <= 5 ? 2 : 2;
      onFinishLevel({
        level,
        stars,
        retries,
        hintsUsed,
      });
    }
  }

  if (!activity) return null;

  return (
    <div className="card-pop">
      <div className="lesson-header">
        <button type="button" className="btn btn-soft btn-sm" onClick={onBackToTrail}>
          <ArrowLeft size={18} />
          <span>Trail</span>
        </button>

        <div className="step-progress-wrap">
          <div className="step-progress-label">
            <span>
              Level {level.id}: {level.title}
            </span>
            <span>
              {stepIdx + 1} / {totalSteps}
            </span>
          </div>
          <div className="progress-track" style={{ height: 14, marginTop: 0 }}>
            <div
              className="progress-fill"
              style={{ width: `${Math.max(10, pct)}%`, background: topic.color }}
            />
          </div>
        </div>
      </div>

      <article className="lesson-card" key={`${level.id}-${stepIdx}`}>
        <div
          className="lesson-topic-tag"
          style={{ background: topic.bgSoft, color: topic.colorDark }}
        >
          <span>{topic.emoji}</span>
          <span>{topic.title}</span>
          {activity.type === 'learn' && <span>• Story Card</span>}
          {activity.type === 'picture' && <span>• Tap a Picture</span>}
          {activity.type === 'choice' && <span>• Pick an Answer</span>}
          {activity.type === 'match' && <span>• Match Game</span>}
        </div>

        {/* ===== LEARN CARD ===== */}
        {activity.type === 'learn' && (
          <>
            <div className="lesson-prompt-row">
              <h1 className="lesson-prompt">{activity.title}</h1>
              <div className="audio-controls-row">
                <AudioButton
                  isSpeaking={isSpeaking}
                  onSpeak={handleReadCurrent}
                  label="Read aloud"
                />
              </div>
            </div>

            <div className="learn-visual">
              <div className="learn-main-emoji" aria-hidden="true">
                {activity.emoji}
              </div>
              {activity.secondaryEmojis?.length > 0 && (
                <div className="learn-side-emojis" aria-hidden="true">
                  {activity.secondaryEmojis.map((e, i) => (
                    <span key={i}>{e}</span>
                  ))}
                </div>
              )}
            </div>

            <p className="learn-body-text">{activity.text}</p>

            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <button type="button" className="btn btn-green btn-lg" onClick={handleNext}>
                <span>Got it! Let&apos;s Play</span>
                <ArrowRight size={22} />
              </button>
            </div>
          </>
        )}

        {/* ===== PICTURE TAP QUESTION ===== */}
        {activity.type === 'picture' && (
          <>
            <div className="lesson-prompt-row">
              <h1 className="lesson-prompt">{activity.prompt}</h1>
              <div className="audio-controls-row">
                <AudioButton
                  isSpeaking={isSpeaking}
                  onSpeak={handleReadCurrent}
                  label="Replay"
                  variant="replay"
                />
              </div>
            </div>

            <div className="picture-options-grid">
              {activity.options.map((opt) => {
                const isRight = status === 'correct' && opt.isCorrect;
                const isTry = status === 'retry' && selectedId === opt.id && !opt.isCorrect;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`picture-option ${isRight ? 'is-correct' : ''} ${isTry ? 'is-try' : ''}`}
                    style={{ background: opt.bg || '#FFF8E8' }}
                    onClick={() => handleOptionTap(opt)}
                    disabled={status === 'correct' && !opt.isCorrect}
                  >
                    <span className="pic-emoji" aria-hidden="true">
                      {opt.emoji}
                    </span>
                    <span className="pic-label">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* ===== MULTIPLE CHOICE QUESTION ===== */}
        {activity.type === 'choice' && (
          <>
            <div className="lesson-prompt-row">
              <h1 className="lesson-prompt">{activity.prompt}</h1>
              <div className="audio-controls-row">
                <AudioButton
                  isSpeaking={isSpeaking}
                  onSpeak={handleReadCurrent}
                  label="Replay"
                  variant="replay"
                />
              </div>
            </div>

            <div className="choice-list">
              {activity.options.map((opt) => {
                const isRight = status === 'correct' && opt.isCorrect;
                const isTry = status === 'retry' && selectedId === opt.id && !opt.isCorrect;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`choice-btn ${isRight ? 'is-correct' : ''} ${isTry ? 'is-try' : ''}`}
                    onClick={() => handleOptionTap(opt)}
                    disabled={status === 'correct' && !opt.isCorrect}
                  >
                    <span className="choice-emoji" aria-hidden="true">
                      {opt.emoji}
                    </span>
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* ===== MATCH MINI-GAME ===== */}
        {activity.type === 'match' && (
          <>
            <div className="lesson-prompt-row">
              <h1 className="lesson-prompt">{activity.prompt}</h1>
              <div className="audio-controls-row">
                <AudioButton
                  isSpeaking={isSpeaking}
                  onSpeak={handleReadCurrent}
                  label="Replay"
                  variant="replay"
                />
              </div>
            </div>

            <p style={{ marginTop: -8, marginBottom: 16, color: 'var(--ink-soft)', fontWeight: 700 }}>
              1️⃣ Tap an animal on the left &nbsp;→&nbsp; 2️⃣ Tap its match on the right!
            </p>

            <div className="match-grid">
              <div className="match-col">
                {activity.pairs.map((p) => {
                  const isMatched = matchedIds.includes(p.id);
                  const isSel = matchLeft === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      disabled={isMatched}
                      className={`match-tile ${isSel ? 'selected' : ''} ${isMatched ? 'matched' : ''}`}
                      onClick={() => handleMatchLeftTap(p.id)}
                    >
                      <span style={{ fontSize: 30 }}>{p.leftEmoji}</span>
                      <span>{p.leftLabel}</span>
                      {isMatched && <span>✅</span>}
                    </button>
                  );
                })}
              </div>

              <div className="match-col">
                {rightTiles.map((rt) => {
                  const isMatched = matchedIds.includes(rt.id);
                  const isMismatch = mismatchPair === rt.id;
                  return (
                    <button
                      key={rt.id}
                      type="button"
                      disabled={isMatched}
                      className={`match-tile ${isMatched ? 'matched' : ''} ${isMismatch ? 'mismatch' : ''}`}
                      onClick={() => handleMatchRightTap(rt.id)}
                    >
                      <span>{rt.label}</span>
                      {isMatched && <span>✨</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* ===== FEEDBACK & CLUE AREA ===== */}
        {activity.type !== 'learn' && status === 'idle' && showHintBox && activity.hint && (
          <div className="feedback-banner hint" role="status">
            <div>
              <h4>💡 Gentle Clue</h4>
              <p>{activity.hint}</p>
            </div>
          </div>
        )}

        {status === 'retry' && (
          <div className="feedback-banner hint" role="status">
            <div>
              <h4>💛 Great try! Keep exploring!</h4>
              <p>{feedbackText}</p>
            </div>
          </div>
        )}

        {status === 'correct' && (
          <div className="feedback-banner success" role="status">
            <div>
              <h4>
                <Sparkles size={18} style={{ verticalAlign: '-3px', marginRight: 6 }} />
                Yay! You did it!
              </h4>
              <p>{feedbackText}</p>
              {activity.fact && (
                <p style={{ marginTop: 6, fontWeight: 700, fontSize: '0.96rem' }}>
                  🌟 Fun fact: {activity.fact}
                </p>
              )}
            </div>
            <button type="button" className="btn btn-green" onClick={handleNext}>
              <span>{stepIdx === totalSteps - 1 ? 'Finish Level!' : 'Next Question'}</span>
              <ArrowRight size={20} />
            </button>
          </div>
        )}

        {activity.type !== 'learn' && status !== 'correct' && (
          <div className="lesson-action-bar">
            <button type="button" className="btn btn-soft btn-sm" onClick={handleHint}>
              <Lightbulb size={18} color="#D69500" />
              <span>Give me a clue</span>
            </button>
            <span style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
              No rush — curiosity wins every time!
            </span>
          </div>
        )}
      </article>
    </div>
  );
}
