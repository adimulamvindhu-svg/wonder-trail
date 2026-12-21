import React, { useEffect } from 'react';
import { ArrowRight, Map, RotateCcw } from 'lucide-react';
import AudioButton from '../components/AudioButton.jsx';
import { ENCOURAGING_COMPLETION_MESSAGES } from '../utils/audio.js';

const CONFETTI_COLORS = ['#FFB800', '#32B65A', '#2396F3', '#FF7B3A', '#845CF9', '#FF6B8A'];

export default function CompleteScreen({
  result,
  isSpeaking,
  onSpeak,
  onNextLevel,
  onReplay,
  onBackToTrail,
}) {
  const { level, stars, retries, hintsUsed, newlyEarnedBadges } = result;
  const cheer =
    ENCOURAGING_COMPLETION_MESSAGES[(level.id - 1) % ENCOURAGING_COMPLETION_MESSAGES.length];
  const hasNext = level.id < 50;

  const praiseDetail =
    retries > 0
      ? `You showed awesome courage with ${retries} brave ${retries === 1 ? 'try' : 'tries'}!`
      : hintsUsed > 0
      ? `You stayed curious and used ${hintsUsed} helpful ${hintsUsed === 1 ? 'clue' : 'clues'}!`
      : 'You listened so carefully and worked through every question!';

  useEffect(() => {
    const timer = setTimeout(() => {
      onSpeak(`${cheer} ${praiseDetail}`);
    }, 300);
    return () => clearTimeout(timer);
  }, [level.id]);

  return (
    <section className="complete-card card-pop">
      <div className="confetti-layer" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, i) => (
          <div
            key={i}
            className="confetti-piece"
            style={{
              left: `${(i * 5.8 + 2) % 96}%`,
              background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
              animationDelay: `${(i % 6) * 0.35}s`,
              animationDuration: `${2.6 + (i % 4) * 0.45}s`,
            }}
          />
        ))}
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            width: 112,
            height: 112,
            borderRadius: '50%',
            margin: '0 auto 10px',
            border: '6px solid #FFFFFF',
            overflow: 'hidden',
            boxShadow: '0 8px 20px rgba(255,184,0,0.3)',
            background: '#FFF8E7',
          }}
        >
          <img
            src="./images/pip-mascot.jpg"
            alt="Pip cheering happily"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        <h1 className="hero-title" style={{ fontSize: 'clamp(1.95rem, 4.5vw, 2.7rem)', marginBottom: 8 }}>
          You Did It! <span>Level {level.id}</span> Complete!
        </h1>

        <div className="stars-celebrate" aria-label={`You earned ${stars} stars`}>
          {Array.from({ length: 3 }).map((_, idx) => (
            <span
              key={idx}
              className="star-big"
              style={{
                animationDelay: `${idx * 0.16}s`,
                opacity: idx < stars ? 1 : 0.25,
              }}
            >
              ⭐
            </span>
          ))}
        </div>

        <p style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--ink)', margin: '0 auto 8px', maxWidth: 540 }}>
          {cheer}
        </p>
        <p style={{ fontSize: '1.05rem', color: 'var(--ink-soft)', margin: '0 auto 18px', maxWidth: 520 }}>
          {praiseDetail}
        </p>

        <AudioButton
          isSpeaking={isSpeaking}
          onSpeak={() => onSpeak(`${cheer} ${praiseDetail}`)}
          label="Hear cheer again"
        />

        {newlyEarnedBadges?.length > 0 && (
          <div style={{ marginTop: 22 }}>
            <div style={{ fontWeight: 800, fontSize: '0.96rem', color: '#825400', marginBottom: 8 }}>
              🎉 New Badge Unlocked!
            </div>
            <div className="badge-unlock-strip">
              {newlyEarnedBadges.map((b) => (
                <div key={b.id} className="badge-chip">
                  <span style={{ fontSize: 24 }}>{b.icon}</span>
                  <span>{b.title}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="howto-footer-bar" style={{ marginTop: 28 }}>
          {hasNext && (
            <button type="button" className="btn btn-green btn-lg" onClick={onNextLevel}>
              <span>Play Level {level.id + 1}</span>
              <ArrowRight size={22} />
            </button>
          )}
          <button type="button" className="btn btn-soft" onClick={onBackToTrail}>
            <Map size={20} />
            <span>Back to Trail</span>
          </button>
          <button type="button" className="btn btn-soft" onClick={onReplay}>
            <RotateCcw size={20} />
            <span>Replay Level</span>
          </button>
        </div>
      </div>
    </section>
  );
}
