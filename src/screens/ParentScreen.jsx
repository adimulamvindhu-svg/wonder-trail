import React, { useState } from 'react';
import { ShieldCheck, Trash2, ArrowLeft, Lock } from 'lucide-react';
import { TOPICS, TOPIC_MAP } from '../data/topics.js';
import { LEVELS } from '../data/levels.js';
import { BADGE_DEFINITIONS, getTotalStars } from '../utils/storage.js';

export default function ParentScreen({
  progress,
  onUpdateSetting,
  onResetProgress,
  onBackHome,
}) {
  const [unlockedGate, setUnlockedGate] = useState(false);
  const [answer, setAnswer] = useState('');
  const [gateError, setGateError] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const completedCount = Object.keys(progress.completedLevels || {}).length;
  const totalStars = getTotalStars(progress.completedLevels);
  const earnedBadgeSet = new Set(progress.badges || []);

  function handleGateSubmit(e) {
    e.preventDefault();
    if (String(answer).trim() === '11') {
      setUnlockedGate(true);
      setGateError('');
    } else {
      setGateError('Please try the quick grown-up check again (hint: 7 + 4 = 11).');
    }
  }

  if (!unlockedGate) {
    return (
      <div className="card gate-card card-pop">
        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: '50%',
            background: '#EFEAFF',
            color: '#5A3FD6',
            display: 'grid',
            placeItems: 'center',
            margin: '0 auto 14px',
          }}
        >
          <Lock size={30} />
        </div>
        <h1 className="section-title" style={{ fontSize: '1.75rem' }}>
          Grown-Ups Only
        </h1>
        <p className="section-sub" style={{ marginBottom: 18 }}>
          A quick check keeps parent settings safe from little accidental taps.
        </p>

        <form onSubmit={handleGateSubmit}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 800 }}>
            What is 7 + 4?
          </div>
          <input
            type="number"
            inputMode="numeric"
            className="gate-input"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="?"
            aria-label="Answer to 7 plus 4"
          />
          {gateError && (
            <p style={{ color: '#B54708', fontWeight: 700, margin: '4px 0 10px' }}>{gateError}</p>
          )}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 10, flexWrap: 'wrap' }}>
            <button type="submit" className="btn btn-purple">
              <ShieldCheck size={20} />
              <span>Open Parent View</span>
            </button>
            <button type="button" className="btn btn-soft" onClick={onBackHome}>
              <ArrowLeft size={18} />
              <span>Back</span>
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="card-pop">
      <div className="section-head">
        <div>
          <h1 className="section-title">Parent Progress View 🛡️</h1>
          <p className="section-sub">
            All progress is stored privately on this device only — no child account or personal data collected.
          </p>
        </div>
        <button type="button" className="btn btn-soft" onClick={onBackHome}>
          <ArrowLeft size={18} />
          <span>Back to App</span>
        </button>
      </div>

      {/* Overview Stats */}
      <div className="parent-grid">
        <div className="metric-card">
          <div className="metric-val">{completedCount}/50</div>
          <div className="metric-label">Levels Completed</div>
        </div>
        <div className="metric-card">
          <div className="metric-val">⭐ {totalStars}</div>
          <div className="metric-label">Stars Earned</div>
        </div>
        <div className="metric-card">
          <div className="metric-val">{progress.streak.totalDays || 0}</div>
          <div className="metric-label">Total Learning Days</div>
        </div>
        <div className="metric-card">
          <div className="metric-val">🔥 {progress.streak.current || 0}d</div>
          <div className="metric-label">Current Gentle Streak</div>
        </div>
      </div>

      <div className="parent-two-col">
        {/* Topics Explored */}
        <section className="card">
          <h2 style={{ fontFamily: 'var(--font-display)', margin: '0 0 14px', fontSize: '1.35rem' }}>
            Topics Explored
          </h2>
          {TOPICS.map((t) => {
            const topicLevels = LEVELS.filter((l) => l.topic === t.id);
            const done = topicLevels.filter((l) => progress.completedLevels?.[l.id]).length;
            const pct = Math.round((done / topicLevels.length) * 100);
            return (
              <div key={t.id} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '0.96rem' }}>
                  <span>
                    {t.emoji} {t.title}
                  </span>
                  <span style={{ color: t.colorDark }}>
                    {done} / {topicLevels.length} ({pct}%)
                  </span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${pct}%`, background: t.color }} />
                </div>
              </div>
            );
          })}

          <div
            style={{
              marginTop: 18,
              padding: '12px 14px',
              background: '#F4F9F6',
              borderRadius: 16,
              fontSize: '0.92rem',
              color: '#1E5B37',
              fontWeight: 700,
            }}
          >
            🌱 Curiosity Highlights: {progress.curiosityStats.totalBraveTries || 0} brave retries •{' '}
            {progress.curiosityStats.totalHintsUsed || 0} clues explored •{' '}
            {progress.curiosityStats.totalGuideQuestions || 0} Pip questions asked
          </div>
        </section>

        {/* Controls */}
        <section className="card">
          <h2 style={{ fontFamily: 'var(--font-display)', margin: '0 0 8px', fontSize: '1.35rem' }}>
            Safety &amp; App Controls
          </h2>

          <div className="setting-row">
            <div>
              <strong>AI Learning Guide (Pip)</strong>
              <div style={{ fontSize: '0.88rem', color: 'var(--ink-soft)' }}>
                Currently running in <strong>Demo Mode</strong> with prepared kid-safe answers (no API keys in browser).
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={progress.settings.aiGuideEnabled}
              aria-label="Toggle AI Learning Guide"
              className={`toggle-switch ${progress.settings.aiGuideEnabled ? 'on' : ''}`}
              onClick={() =>
                onUpdateSetting('aiGuideEnabled', !progress.settings.aiGuideEnabled)
              }
            >
              <span className="toggle-knob" />
            </button>
          </div>

          <div className="setting-row">
            <div>
              <strong>Read Questions Aloud</strong>
              <div style={{ fontSize: '0.88rem', color: 'var(--ink-soft)' }}>
                Uses built-in browser text-to-speech when playing levels.
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={progress.settings.voiceEnabled}
              aria-label="Toggle read aloud voice"
              className={`toggle-switch ${progress.settings.voiceEnabled ? 'on' : ''}`}
              onClick={() => onUpdateSetting('voiceEnabled', !progress.settings.voiceEnabled)}
            >
              <span className="toggle-knob" />
            </button>
          </div>

          <div className="setting-row">
            <div>
              <strong>Auto-Read New Questions</strong>
              <div style={{ fontSize: '0.88rem', color: 'var(--ink-soft)' }}>
                Automatically reads each question when it opens.
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={progress.settings.autoReadQuestions}
              aria-label="Toggle auto-read questions"
              className={`toggle-switch ${progress.settings.autoReadQuestions ? 'on' : ''}`}
              onClick={() =>
                onUpdateSetting('autoReadQuestions', !progress.settings.autoReadQuestions)
              }
            >
              <span className="toggle-knob" />
            </button>
          </div>

          <div className="setting-row">
            <div>
              <strong>Sound Effects</strong>
              <div style={{ fontSize: '0.88rem', color: 'var(--ink-soft)' }}>
                Gentle chimes for buttons, hints, and level cheers.
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={progress.settings.soundEnabled}
              aria-label="Toggle sound effects"
              className={`toggle-switch ${progress.settings.soundEnabled ? 'on' : ''}`}
              onClick={() => onUpdateSetting('soundEnabled', !progress.settings.soundEnabled)}
            >
              <span className="toggle-knob" />
            </button>
          </div>

          <div className="setting-row">
            <div>
              <strong>Unlock All 50 Levels (Preview)</strong>
              <div style={{ fontSize: '0.88rem', color: 'var(--ink-soft)' }}>
                Lets you inspect Nature, Space, or Everyday Life levels right away.
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={progress.settings.unlockAllPreview}
              aria-label="Toggle unlock all preview mode"
              className={`toggle-switch ${progress.settings.unlockAllPreview ? 'on' : ''}`}
              onClick={() =>
                onUpdateSetting('unlockAllPreview', !progress.settings.unlockAllPreview)
              }
            >
              <span className="toggle-knob" />
            </button>
          </div>
        </section>
      </div>

      {/* Recent Activity */}
      <section className="card" style={{ marginTop: 18 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', margin: '0 0 10px', fontSize: '1.35rem' }}>
          Recent Activity
        </h2>
        {progress.recentActivity.length === 0 ? (
          <p style={{ color: 'var(--ink-soft)', margin: 0 }}>
            No completed levels yet — finish Level 1 to see your child&apos;s first adventure here!
          </p>
        ) : (
          progress.recentActivity.slice(0, 8).map((item) => {
            const t = TOPIC_MAP[item.topic];
            return (
              <div key={item.id} className="activity-item">
                <div>
                  <strong>
                    {t?.emoji || '⭐'} Level {item.levelId}: {item.title}
                  </strong>
                  <div style={{ fontSize: '0.86rem', color: 'var(--ink-soft)' }}>
                    {t?.title || item.topic} • {item.dateLabel}
                  </div>
                </div>
                <div style={{ fontSize: '1.05rem', whiteSpace: 'nowrap' }}>
                  {'⭐'.repeat(item.stars || 1)}
                </div>
              </div>
            );
          })
        )}
      </section>

      {/* Badges */}
      <section className="card" style={{ marginTop: 18 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', margin: '0 0 6px', fontSize: '1.35rem' }}>
          Badges Collected ({progress.badges.length}/{BADGE_DEFINITIONS.length})
        </h2>
        <div className="badges-showcase">
          {BADGE_DEFINITIONS.map((b) => {
            const earned = earnedBadgeSet.has(b.id);
            return (
              <div key={b.id} className={`badge-tile ${earned ? 'earned' : ''}`}>
                <div style={{ fontSize: 32 }}>{b.icon}</div>
                <div style={{ fontWeight: 800, fontSize: '0.94rem', marginTop: 4 }}>{b.title}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--ink-soft)', marginTop: 2 }}>
                  {b.description}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reset Control */}
      <div style={{ marginTop: 22, display: 'flex', justifyContent: 'flex-end', gap: 12, flexWrap: 'wrap' }}>
        {!confirmReset ? (
          <button
            type="button"
            className="btn btn-soft btn-sm"
            onClick={() => setConfirmReset(true)}
            style={{ color: '#B42318' }}
          >
            <Trash2 size={16} />
            <span>Reset Local Progress</span>
          </button>
        ) : (
          <>
            <span style={{ alignSelf: 'center', fontWeight: 800, color: '#B42318' }}>
              Clear all saved levels and stars?
            </span>
            <button
              type="button"
              className="btn btn-orange btn-sm"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
            >
              Yes, Reset
            </button>
            <button
              type="button"
              className="btn btn-soft btn-sm"
              onClick={() => setConfirmReset(false)}
            >
              Cancel
            </button>
          </>
        )}
      </div>
    </div>
  );
}
