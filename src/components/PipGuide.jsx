import React, { useEffect, useRef, useState } from 'react';
import { Send, Volume2, X } from 'lucide-react';
import { askPipDemo, QUICK_CHIPS } from '../utils/aiGuide.js';

export default function PipGuide({
  enabled,
  topic,
  level,
  currentActivity,
  voiceEnabled,
  onSpeak,
  onGuideInteraction,
}) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [count, setCount] = useState(0);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'bot',
      text: "Hi explorer! I'm Pip! Tap a button below or ask me a question about today's level!",
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    setMessages([
      {
        id: `intro-${level?.id || 'home'}`,
        role: 'bot',
        text: level
          ? `Hoo-ray! We're playing "${level.title}". Need a clue, simple explanation, or fun fact?`
          : "Hi explorer! I'm Pip, your friendly learning buddy! Pick a topic or ask a curious question!",
      },
    ]);
  }, [level?.id]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  if (!enabled) return null;

  function submitQuestion(rawText) {
    const clean = String(rawText || '').trim();
    if (!clean) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: clean };
    const nextCount = count + 1;
    setCount(nextCount);

    const response = askPipDemo({
      userText: clean,
      topic,
      level,
      currentActivity,
      interactionCount: nextCount,
    });

    const botMsg = {
      id: `b-${Date.now() + 1}`,
      role: 'bot',
      text: response.text,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
    if (onGuideInteraction) onGuideInteraction();
    if (voiceEnabled && onSpeak) onSpeak(response.text);
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    submitQuestion(input);
  }

  return (
    <>
      <button
        type="button"
        className="pip-fab"
        onClick={() => setOpen(true)}
        aria-label="Open Pip learning guide"
      >
        <div className="pip-fab-avatar">
          <img src="./images/pip-mascot.jpg" alt="Pip the owl" />
        </div>
        <span className="pip-fab-label">Ask Pip</span>
      </button>

      {open && (
        <div
          className="pip-drawer-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <section className="pip-panel" role="dialog" aria-label="Pip AI Learning Guide">
            <div className="pip-header">
              <div className="pip-header-info">
                <div className="pip-fab-avatar" style={{ width: 46, height: 46 }}>
                  <img src="./images/pip-mascot.jpg" alt="Pip" />
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.15rem' }}>
                    Pip the Owl Guide
                  </div>
                  <span className="pip-demo-tag">Demo Guide • Prepared Responses</span>
                </div>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setOpen(false)}
                aria-label="Close Pip guide"
                style={{ minWidth: 40, height: 40, padding: 0 }}
              >
                <X size={18} />
              </button>
            </div>

            <div className="pip-messages">
              {messages.map((msg) => (
                <div key={msg.id} className={`pip-msg ${msg.role}`}>
                  <div>{msg.text}</div>
                  {msg.role === 'bot' && onSpeak && (
                    <button
                      type="button"
                      onClick={() => onSpeak(msg.text)}
                      style={{
                        marginTop: 6,
                        background: 'transparent',
                        border: 'none',
                        padding: 0,
                        color: '#0F6A62',
                        fontWeight: 800,
                        fontSize: '0.82rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        cursor: 'pointer',
                      }}
                    >
                      <Volume2 size={14} /> Read aloud
                    </button>
                  )}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            <div className="pip-chips">
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  className="pip-chip"
                  onClick={() => submitQuestion(chip.prompt)}
                >
                  {chip.icon} {chip.label}
                </button>
              ))}
            </div>

            <form className="pip-input-row" onSubmit={handleFormSubmit}>
              <input
                type="text"
                className="pip-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about this topic..."
                maxLength={140}
                aria-label="Ask Pip a learning question"
              />
              <button
                type="submit"
                className="btn btn-green btn-sm"
                style={{ minWidth: 50, padding: '0 14px', boxShadow: '0 4px 0 #218C42' }}
                aria-label="Send question to Pip"
              >
                <Send size={18} />
              </button>
            </form>

            <div className="pip-safety-note">
              Kid-safe demo helper: never asks for personal info. Grown-ups can turn Pip off in Parent View.
            </div>
          </section>
        </div>
      )}
    </>
  );
}
