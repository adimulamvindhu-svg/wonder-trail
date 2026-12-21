import React from 'react';
import { Play, HelpCircle, Sparkles, Compass } from 'lucide-react';
import AudioButton from '../components/AudioButton.jsx';

export default function WelcomeScreen({
  completedCount,
  nextLevelId,
  streak,
  isSpeaking,
  onSpeakWelcome,
  onStartAdventure,
  onHowToPlay,
  onChooseTopics,
  seenHowToPlay,
}) {
  const hasProgress = completedCount > 0;

  return (
    <div className="card-pop">
      {streak.welcomedBack && (
        <div className="welcome-back-banner" role="status">
          <span>🌈 Welcome back, explorer! Taking a rest day is totally okay — all {completedCount} of your completed levels and rewards are safe!</span>
        </div>
      )}

      <section className="hero-card">
        <div>
          <div className="hero-badge">
            <Sparkles size={16} />
            <span>50 Fun Levels • Ages 4–9 • No Account Needed</span>
          </div>

          <h1 className="hero-title">
            Play, Listen &amp; <span>Explore</span> Your World!
          </h1>

          <p className="hero-subtitle">
            Join Pip the friendly owl on a sunny adventure through Animals, Nature, Space, and Everyday Life!
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={seenHowToPlay ? onStartAdventure : onHowToPlay}
            >
              <Play size={22} fill="#2A2540" />
              <span>
                {hasProgress
                  ? `Continue Level ${nextLevelId}`
                  : seenHowToPlay
                  ? 'Start Level 1'
                  : "Let's Play!"}
              </span>
            </button>

            <button type="button" className="btn btn-blue" onClick={onChooseTopics}>
              <Compass size={20} />
              <span>Explore Topics</span>
            </button>

            <button type="button" className="btn btn-soft" onClick={onHowToPlay}>
              <HelpCircle size={20} />
              <span>How to Play</span>
            </button>
          </div>

          <div style={{ marginTop: 18 }}>
            <AudioButton
              isSpeaking={isSpeaking}
              onSpeak={onSpeakWelcome}
              label="Hear Pip say hello"
            />
          </div>
        </div>

        <div className="hero-mascot-wrap">
          <div className="hero-mascot-frame">
            <img src="./images/pip-mascot.jpg" alt="Pip the friendly baby owl guide waving hello" />
          </div>
          <div className="hero-speech-bubble">
            “Hoo-ray! Ready to earn stars and learn something awesome?”
          </div>
        </div>
      </section>

      <section className="safe-strip" aria-label="Kid-safe promise">
        <div className="safe-item">
          <div className="safe-item-icon" style={{ background: '#E8F8EE' }}>🛡️</div>
          <div>
            <strong>100% Kid-Safe</strong>
            <span>No ads, no stranger chat, no outside links</span>
          </div>
        </div>
        <div className="safe-item">
          <div className="safe-item-icon" style={{ background: '#FFF5D9' }}>⭐</div>
          <div>
            <strong>Kind Rewards</strong>
            <span>Stars, badges &amp; gentle clues when trying again</span>
          </div>
        </div>
        <div className="safe-item">
          <div className="safe-item-icon" style={{ background: '#EAF4FF' }}>🎧</div>
          <div>
            <strong>Listen &amp; Read</strong>
            <span>Every question can be read aloud anytime</span>
          </div>
        </div>
      </section>
    </div>
  );
}
