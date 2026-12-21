import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import AudioButton from '../components/AudioButton.jsx';

const STEPS = [
  {
    num: 1,
    color: '#2396F3',
    emoji: '🎯',
    title: 'Answer Fun Questions',
    text: 'Listen to the question or read along. Tap a colorful picture, pick an answer, or match pairs! If you miss one, you get a gentle clue and can try again.',
  },
  {
    num: 2,
    color: '#FFB800',
    emoji: '⭐',
    title: 'Collect Shiny Rewards',
    text: 'Every finished level earns shiny stars and fun badges! Staying curious and trying your best is always celebrated.',
  },
  {
    num: 3,
    color: '#32B65A',
    emoji: '🗺️',
    title: 'Unlock 50 Levels',
    text: 'Finish a level to unlock the next stepping stone across Animals, Nature, Space, and Everyday Life!',
  },
];

export default function HowToPlayScreen({ isSpeaking, onSpeak, onStartLevel1, onGoTopics }) {
  const fullNarration =
    'Welcome to Wonder Trail! Here is how to play. Step 1: Answer fun questions by tapping a picture, choosing an answer, or matching pairs. If you miss one, you get a gentle clue and can try again! Step 2: Collect shiny stars and badges for finishing levels and being curious. Step 3: Unlock 50 levels across Animals, Nature, Space, and Everyday Life. Missing a day never erases your stars or progress!';

  return (
    <div className="card-pop">
      <div className="section-head">
        <div>
          <h1 className="section-title">How to Play Wonder Trail 🎈</h1>
          <p className="section-sub">Three easy steps and you are ready to explore!</p>
        </div>
        <AudioButton
          isSpeaking={isSpeaking}
          onSpeak={() => onSpeak(fullNarration)}
          label="Read how to play"
        />
      </div>

      <div className="howto-grid">
        {STEPS.map((step) => (
          <div key={step.num} className="howto-card">
            <div className="howto-num" style={{ background: step.color }}>
              {step.num}
            </div>
            <div className="howto-emoji" aria-hidden="true">
              {step.emoji}
            </div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        ))}
      </div>

      <div className="streak-friendly-box">
        <div style={{ fontSize: 42 }} aria-hidden="true">🌈</div>
        <div>
          <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.18rem', display: 'block', marginBottom: 4 }}>
            Gentle Daily Streak Promise
          </strong>
          <span style={{ color: 'var(--ink-soft)', fontSize: '1rem', lineHeight: 1.45 }}>
            Playing each day builds your streak, and resting is okay too! Missing a day will <strong>never</strong> take away your stars, badges, or unlocked levels.
          </span>
        </div>
      </div>

      <div className="howto-footer-bar">
        <button type="button" className="btn btn-green btn-lg" onClick={onStartLevel1}>
          <span>Start My Adventure</span>
          <ArrowRight size={22} />
        </button>
        <button type="button" className="btn btn-soft btn-lg" onClick={onGoTopics}>
          <Compass size={22} />
          <span>Choose a Topic</span>
        </button>
      </div>
    </div>
  );
}
