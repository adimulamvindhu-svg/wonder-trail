// Privacy-first local progress storage.
// Stores NO personal information (no name, email, age, photo, or account ID).

const STORAGE_KEY = 'wonder_trail_progress_v1';

export function getTodayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDayDiff(prevKey, nextKey) {
  if (!prevKey || !nextKey) return 999;
  const [y1, m1, d1] = prevKey.split('-').map(Number);
  const [y2, m2, d2] = nextKey.split('-').map(Number);
  const a = new Date(y1, m1 - 1, d1);
  const b = new Date(y2, m2 - 1, d2);
  return Math.round((b - a) / (1000 * 60 * 60 * 24));
}

export const DEFAULT_STATE = {
  seenHowToPlay: false,
  completedLevels: {}, // { [levelId]: { stars: 1..3, completedAt: ISO, topic: 'animals', retries: 0, hintsUsed: 0 } }
  badges: [], // ['first-step', ...]
  streak: {
    current: 0,
    totalDays: 0,
    lastPlayedDate: null, // 'YYYY-MM-DD'
    historyDates: [], // unique YYYY-MM-DD strings
    welcomedBack: false,
  },
  curiosityStats: {
    totalQuestionsAnswered: 0,
    totalBraveTries: 0,
    totalHintsUsed: 0,
    totalGuideQuestions: 0,
  },
  recentActivity: [], // [{ id, levelId, title, topic, stars, dateLabel, timestamp }]
  settings: {
    aiGuideEnabled: true,
    soundEnabled: true,
    voiceEnabled: true,
    autoReadQuestions: true,
    unlockAllPreview: false,
  },
};

export function loadProgress() {
  if (typeof window === 'undefined') return structuredCloneSafe(DEFAULT_STATE);
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredCloneSafe(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredCloneSafe(DEFAULT_STATE),
      ...parsed,
      streak: {
        ...DEFAULT_STATE.streak,
        ...(parsed.streak || {}),
      },
      curiosityStats: {
        ...DEFAULT_STATE.curiosityStats,
        ...(parsed.curiosityStats || {}),
      },
      settings: {
        ...DEFAULT_STATE.settings,
        ...(parsed.settings || {}),
      },
      completedLevels: parsed.completedLevels || {},
      badges: Array.isArray(parsed.badges) ? parsed.badges : [],
      recentActivity: Array.isArray(parsed.recentActivity) ? parsed.recentActivity : [],
    };
  } catch {
    return structuredCloneSafe(DEFAULT_STATE);
  }
}

export function saveProgress(state) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearProgress() {
  if (typeof window === 'undefined') return structuredCloneSafe(DEFAULT_STATE);
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return structuredCloneSafe(DEFAULT_STATE);
}

/**
 * Forgiving daily streak update:
 * - Same day: keep current streak unchanged.
 * - Next day (diff === 1): current + 1.
 * - Missed day(s) (diff > 1): NEVER erase progress, stars, badges, or totalDays!
 *   Gentle soft start: keeps a forgiving "Rest day friendly" restart at 1 (or keeps 1+ active today)
 *   and sets welcomedBack=true so the UI gives a cheerful welcome-back note instead of guilt.
 */
export function updateForgivingStreak(streak) {
  const today = getTodayKey();
  const prev = streak?.lastPlayedDate;
  const history = Array.isArray(streak?.historyDates) ? [...streak.historyDates] : [];

  if (!history.includes(today)) {
    history.push(today);
  }

  if (prev === today) {
    return {
      ...streak,
      lastPlayedDate: today,
      historyDates: history,
      totalDays: history.length,
      welcomedBack: false,
    };
  }

  const diff = getDayDiff(prev, today);
  if (!prev) {
    return {
      current: 1,
      totalDays: history.length,
      lastPlayedDate: today,
      historyDates: history,
      welcomedBack: false,
    };
  }

  if (diff === 1) {
    return {
      current: Math.max(1, (streak.current || 0) + 1),
      totalDays: history.length,
      lastPlayedDate: today,
      historyDates: history,
      welcomedBack: false,
    };
  }

  // Missed one or more days — keep all stars/badges/totalDays intact!
  // Gently give a forgiving "welcome back" sparkle.
  return {
    current: Math.max(1, streak.current === 0 ? 1 : 1),
    totalDays: history.length,
    lastPlayedDate: today,
    historyDates: history,
    welcomedBack: true,
  };
}

export function getTotalStars(completedLevels) {
  return Object.values(completedLevels || {}).reduce((sum, item) => sum + (item?.stars || 0), 0);
}

export function isLevelUnlocked(levelId, completedLevels, unlockAllPreview = false) {
  if (unlockAllPreview) return true;
  if (levelId <= 1) return true;
  return Boolean(completedLevels?.[levelId - 1]);
}

export function getNextUnlockedLevel(completedLevels, maxLevel = 50) {
  for (let i = 1; i <= maxLevel; i += 1) {
    if (!completedLevels?.[i]) return i;
  }
  return maxLevel;
}

export const BADGE_DEFINITIONS = [
  {
    id: 'first-step',
    title: 'First Step',
    icon: '🌱',
    color: '#38B000',
    description: 'Completed your very first level!',
    check: (state) => Object.keys(state.completedLevels).length >= 1,
  },
  {
    id: 'animal-pal',
    title: 'Animal Pal',
    icon: '🐘',
    color: '#FF8C42',
    description: 'Finished 3 Animal levels!',
    check: (state) =>
      Object.values(state.completedLevels).filter((x) => x.topic === 'animals').length >= 3,
  },
  {
    id: 'meadow-hero',
    title: 'Meadow Hero',
    icon: '🦁',
    color: '#FFB800',
    description: 'Finished 5 Animal levels!',
    check: (state) =>
      Object.values(state.completedLevels).filter((x) => x.topic === 'animals').length >= 5,
  },
  {
    id: 'curious-mind',
    title: 'Curious Mind',
    icon: '🦉',
    color: '#8E5CFF',
    description: 'Used clues or asked Pip 3 times!',
    check: (state) =>
      (state.curiosityStats.totalHintsUsed || 0) + (state.curiosityStats.totalGuideQuestions || 0) >= 3,
  },
  {
    id: 'brave-try',
    title: 'Brave Explorer',
    icon: '💪',
    color: '#2196F3',
    description: 'Kept trying after a tricky question!',
    check: (state) => (state.curiosityStats.totalBraveTries || 0) >= 2,
  },
  {
    id: 'nature-buddy',
    title: 'Nature Buddy',
    icon: '🌿',
    color: '#2E9E5B',
    description: 'Explored a Nature level!',
    check: (state) =>
      Object.values(state.completedLevels).some((x) => x.topic === 'nature'),
  },
  {
    id: 'star-gazer',
    title: 'Star Gazer',
    icon: '🚀',
    color: '#6C5CE7',
    description: 'Explored a Space level!',
    check: (state) =>
      Object.values(state.completedLevels).some((x) => x.topic === 'space'),
  },
  {
    id: 'everyday-helper',
    title: 'Everyday Helper',
    icon: '🏠',
    color: '#FF6B6B',
    description: 'Explored an Everyday Life level!',
    check: (state) =>
      Object.values(state.completedLevels).some((x) => x.topic === 'everyday'),
  },
  {
    id: 'ten-levels',
    title: 'Trail Blazer',
    icon: '🏅',
    color: '#FFB800',
    description: 'Completed 10 levels on Wonder Trail!',
    check: (state) => Object.keys(state.completedLevels).length >= 10,
  },
  {
    id: 'star-collector',
    title: 'Star Collector',
    icon: '🌟',
    color: '#F59E0B',
    description: 'Earned 15 or more shiny stars!',
    check: (state) => getTotalStars(state.completedLevels) >= 15,
  },
  {
    id: 'all-topics',
    title: 'World Explorer',
    icon: '🌍',
    color: '#00A8E8',
    description: 'Tried all 4 learning topics!',
    check: (state) => {
      const topics = new Set(Object.values(state.completedLevels).map((x) => x.topic));
      return ['animals', 'nature', 'space', 'everyday'].every((t) => topics.has(t));
    },
  },
  {
    id: 'trail-master',
    title: 'Wonder Champion',
    icon: '👑',
    color: '#FF9F1C',
    description: 'Completed all 50 levels!',
    check: (state) => Object.keys(state.completedLevels).length >= 50,
  },
];

export function computeEarnedBadges(state) {
  const existing = new Set(state.badges || []);
  const newlyEarned = [];
  for (const def of BADGE_DEFINITIONS) {
    if (def.check(state) && !existing.has(def.id)) {
      existing.add(def.id);
      newlyEarned.push(def);
    }
  }
  return {
    allBadgeIds: Array.from(existing),
    newlyEarned,
  };
}

function structuredCloneSafe(obj) {
  return JSON.parse(JSON.stringify(obj));
}
