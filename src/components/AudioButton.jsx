import React from 'react';
import { Volume2, RotateCcw } from 'lucide-react';

export default function AudioButton({ isSpeaking, onSpeak, label = 'Read aloud', variant = 'play' }) {
  return (
    <button
      type="button"
      className={`audio-btn ${isSpeaking ? 'speaking' : ''}`}
      onClick={onSpeak}
      aria-label={label}
    >
      {variant === 'replay' ? <RotateCcw size={18} /> : <Volume2 size={20} />}
      <span>{isSpeaking ? 'Reading...' : label}</span>
    </button>
  );
}
