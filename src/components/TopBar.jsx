import React from 'react';
import { Volume2, VolumeX, ShieldCheck, Flame, Star, Home } from 'lucide-react';

export default function TopBar({
  totalStars,
  streak,
  soundOn,
  onToggleSound,
  onGoHome,
  onOpenParent,
  onOpenTrail,
  currentScreen,
}) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <button className="brand-btn" onClick={onGoHome} aria-label="Go to Wonder Trail home">
          <div className="brand-logo">
            <img src="./images/pip-mascot.jpg" alt="Pip the owl mascot" />
          </div>
          <span className="brand-title">Wonder Trail</span>
        </button>

        <div className="topbar-pills">
          {currentScreen !== 'welcome' && (
            <button
              className="icon-btn"
              onClick={onGoHome}
              title="Home"
              aria-label="Home"
            >
              <Home size={18} />
            </button>
          )}

          <button
            className="stat-pill stars"
            onClick={onOpenTrail}
            title="Stars earned — tap to view trail"
            aria-label={`${totalStars} stars earned`}
          >
            <Star size={18} fill="#FFB800" color="#D69500" />
            <span>{totalStars}</span>
          </button>

          <div
            className="stat-pill streak"
            title="Forgiving learning streak — missing a day never erases your progress!"
            aria-label={`${streak.current || 0} day learning streak, ${streak.totalDays || 0} total learning days`}
          >
            <Flame size={18} fill="#FF7B3A" color="#D85B1E" />
            <span>{streak.current || 0}d</span>
          </div>

          <button
            className={`icon-btn ${soundOn ? '' : 'muted'}`}
            onClick={onToggleSound}
            aria-label={soundOn ? 'Mute sound and voice' : 'Turn sound and voice on'}
            title={soundOn ? 'Sound & Voice ON' : 'Sound & Voice OFF'}
          >
            {soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>

          <button
            className="icon-btn parent-btn"
            onClick={onOpenParent}
            aria-label="Open Parent Progress View"
            title="Parent View"
          >
            <ShieldCheck size={18} />
            <span>Parents</span>
          </button>
        </div>
      </div>
    </header>
  );
}
