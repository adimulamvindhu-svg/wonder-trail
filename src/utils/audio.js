// Child-friendly audio engine: Web Speech API TTS + gentle Web Audio API chimes.
// No external audio files required, works completely offline in modern browsers.

let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, startOffset, duration, volume = 0.12, type = 'sine') {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSfx(kind, soundEnabled = true) {
  if (!soundEnabled) return;
  try {
    switch (kind) {
      case 'tap':
        playTone(520, 0, 0.08, 0.07, 'sine');
        break;
      case 'correct':
        // Bright happy triad
        playTone(523.25, 0, 0.18, 0.11, 'triangle');
        playTone(659.25, 0.09, 0.2, 0.11, 'triangle');
        playTone(783.99, 0.18, 0.34, 0.12, 'triangle');
        break;
      case 'retry':
        // Gentle, non-punishing soft boop (never a harsh buzzer!)
        playTone(360, 0, 0.14, 0.08, 'sine');
        playTone(310, 0.11, 0.18, 0.07, 'sine');
        break;
      case 'hint':
        playTone(620, 0, 0.12, 0.08, 'sine');
        playTone(840, 0.1, 0.18, 0.09, 'sine');
        break;
      case 'complete':
        // Joyful storybook fanfare
        playTone(523.25, 0, 0.18, 0.12, 'triangle');
        playTone(659.25, 0.12, 0.18, 0.12, 'triangle');
        playTone(783.99, 0.24, 0.2, 0.12, 'triangle');
        playTone(1046.5, 0.36, 0.55, 0.14, 'triangle');
        playTone(783.99, 0.42, 0.45, 0.06, 'sine');
        break;
      case 'star':
        playTone(880, 0, 0.12, 0.09, 'sine');
        playTone(1174.66, 0.08, 0.22, 0.1, 'sine');
        break;
      default:
        break;
    }
  } catch {
    // Ignore audio errors on restricted devices
  }
}

export function stopSpeaking() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore
  }
}

function pickFriendlyVoice() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;
  const preferredNames = ['Samantha', 'Google UK English Female', 'Microsoft Aria', 'Microsoft Jenny', 'Karen', 'Moira', 'Tessa', 'Google US English'];
  for (const name of preferredNames) {
    const match = voices.find((v) => v.name.includes(name) && v.lang.startsWith('en'));
    if (match) return match;
  }
  return voices.find((v) => v.lang.startsWith('en')) || voices[0];
}

export function speakText(text, { enabled = true, rate = 0.94, pitch = 1.12, onStart, onEnd } = {}) {
  if (!enabled || !text) {
    if (onEnd) onEnd();
    return false;
  }
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onEnd) onEnd();
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    // Clean emojis out so TTS doesn't read "sparkling heart" weirdly
    const cleaned = String(text)
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleaned) {
      if (onEnd) onEnd();
      return false;
    }
    const utterance = new SpeechSynthesisUtterance(cleaned);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    utterance.pitch = pitch;
    const voice = pickFriendlyVoice();
    if (voice) utterance.voice = voice;
    utterance.onstart = () => onStart && onStart();
    utterance.onend = () => onEnd && onEnd();
    utterance.onerror = () => onEnd && onEnd();
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    if (onEnd) onEnd();
    return false;
  }
}

export const ENCOURAGING_COMPLETION_MESSAGES = [
  'You did it! You finished this level and earned a shiny star!',
  'Hooray! Your curiosity helped you unlock the next adventure!',
  'Wonderful job! You listened carefully and kept trying until you got it!',
  'Super explorer! Every question you answer helps your brain grow stronger!',
  'Way to go! You completed the level and learned something amazing today!',
];

export const ENCOURAGING_RETRY_MESSAGES = [
  'Good try! Thinking helps your brain grow. Take another peek!',
  'Ooh, almost there! Here is a gentle clue to help you out.',
  'Brave try! Even great explorers test a couple of ideas first.',
  'Nice curiosity! Let us listen to a hint and try again.',
];

export const ENCOURAGING_CORRECT_MESSAGES = [
  'Yes! Awesome thinking!',
  'You got it! Hooray!',
  'Spot on, curious explorer!',
  'Brilliant! That is right!',
  'Woohoo! Nice listening and thinking!',
];
