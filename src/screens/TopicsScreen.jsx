import React, { useState } from 'react';
import { Lock, Play } from 'lucide-react';
import { TOPICS, TOPIC_MAP } from '../data/topics.js';
import { LEVELS } from '../data/levels.js';
import { isLevelUnlocked } from '../utils/storage.js';

export default function TopicsScreen({
  completedLevels,
  nextLevelId,
  unlockAllPreview,
  onSelectLevel,
  initialFilter = 'all',
}) {
  const [filter, setFilter] = useState(initialFilter);

  const visibleLevels =
    filter === 'all' ? LEVELS : LEVELS.filter((lvl) => lvl.topic === filter);

  const completedCount = Object.keys(completedLevels || {}).length;

  return (
    <div className="card-pop">
      <div className="section-head">
        <div>
          <h1 className="section-title">Choose Your Adventure! 🗺️</h1>
          <p className="section-sub">
            {completedCount} of 50 levels finished • Pick a topic or follow the stepping stones!
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onSelectLevel(nextLevelId)}
        >
          <Play size={18} fill="#2A2540" />
          <span>Play Level {nextLevelId}</span>
        </button>
      </div>

      {/* Topic Cards */}
      <div className="topic-grid">
        {TOPICS.map((topic) => {
          const topicLevels = LEVELS.filter((l) => l.topic === topic.id);
          const done = topicLevels.filter((l) => completedLevels?.[l.id]).length;
          const pct = Math.round((done / topicLevels.length) * 100);
          const isSelected = filter === topic.id;

          return (
            <button
              key={topic.id}
              type="button"
              className="topic-card"
              style={{
                borderColor: isSelected ? topic.color : 'rgba(42,37,64,0.06)',
              }}
              onClick={() => {
                setFilter(topic.id);
                const el = document.getElementById('trail-map-section');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              <div className="topic-img-box" style={{ background: topic.bgSoft }}>
                <img src={topic.image} alt={`${topic.title} illustration`} />
                <span className="topic-pill">
                  Levels {topic.levelRange[0]}–{topic.levelRange[1]}
                </span>
              </div>
              <div className="topic-body">
                <div className="topic-title-row">
                  <h3>
                    {topic.emoji} {topic.title}
                  </h3>
                  <span style={{ fontWeight: 800, color: topic.colorDark, fontSize: '0.95rem' }}>
                    {done}/{topicLevels.length} done
                  </span>
                </div>
                <p className="topic-desc">{topic.description}</p>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${pct}%`, background: topic.color }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* 50-Level Journey Map */}
      <section id="trail-map-section" style={{ marginTop: 34 }}>
        <div className="section-head">
          <div>
            <h2 className="section-title">Your 50-Level Trail ✨</h2>
            <p className="section-sub">
              {unlockAllPreview
                ? 'Preview Mode is ON (set by parent) — every level is open to explore!'
                : 'Finish each level to unlock the next shining stepping stone.'}
            </p>
          </div>
        </div>

        <div className="topic-tabs" role="tablist" aria-label="Filter levels by topic">
          <button
            type="button"
            className={`tab-chip ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            🌈 All 50 Levels
          </button>
          {TOPICS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`tab-chip ${filter === t.id ? 'active' : ''}`}
              onClick={() => setFilter(t.id)}
            >
              {t.emoji} {t.title}
            </button>
          ))}
        </div>

        <div className="level-grid">
          {visibleLevels.map((lvl) => {
            const topic = TOPIC_MAP[lvl.topic];
            const unlocked = isLevelUnlocked(lvl.id, completedLevels, unlockAllPreview);
            const record = completedLevels?.[lvl.id];
            const isCurrent = unlocked && !record && lvl.id === nextLevelId;

            return (
              <button
                key={lvl.id}
                type="button"
                disabled={!unlocked}
                className={`level-node ${record ? 'completed' : ''} ${isCurrent ? 'current' : ''} ${!unlocked ? 'locked' : ''}`}
                onClick={() => unlocked && onSelectLevel(lvl.id)}
                aria-label={`Level ${lvl.id}: ${lvl.title}${!unlocked ? ' (locked)' : ''}`}
              >
                {isCurrent && <span className="start-tag">Next!</span>}
                <div
                  className="level-num-badge"
                  style={{
                    background: unlocked
                      ? record
                        ? '#32B65A'
                        : topic.color
                      : '#B9B4C7',
                  }}
                >
                  {unlocked ? lvl.id : <Lock size={22} />}
                </div>
                <div className="level-emoji" aria-hidden="true">
                  {lvl.badgeEmoji}
                </div>
                <div className="level-name">{lvl.title}</div>
                <div className="level-stars-row" aria-label={record ? `${record.stars} stars earned` : 'Not played yet'}>
                  {record
                    ? '⭐'.repeat(record.stars) + '☆'.repeat(Math.max(0, 3 - record.stars))
                    : unlocked
                    ? 'Ready!'
                    : 'Locked'}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
