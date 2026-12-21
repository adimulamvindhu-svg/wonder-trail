import React, { useEffect, useState, useCallback } from 'react';
import TopBar from './components/TopBar.jsx';
import PipGuide from './components/PipGuide.jsx';
import WelcomeScreen from './screens/WelcomeScreen.jsx';
import HowToPlayScreen from './screens/HowToPlayScreen.jsx';
import TopicsScreen from './screens/TopicsScreen.jsx';
import LessonScreen from './screens/LessonScreen.jsx';
import CompleteScreen from './screens/CompleteScreen.jsx';
import ParentScreen from './screens/ParentScreen.jsx';
import { LEVEL_MAP } from './data/levels.js';
import {
  clearProgress,
  computeEarnedBadges,
  getNextUnlockedLevel,
  getTotalStars,
  loadProgress,
  saveProgress,
  updateForgivingStreak,
} from './utils/storage.js';
import { playSfx, speakText, stopSpeaking } from './utils/audio.js';

export default function App() {
  const [progress, setProgress] = useState(() => loadProgress());
  const [screen, setScreen] = useState('welcome'); // 'welcome' | 'howto' | 'topics' | 'lesson' | 'complete' | 'parent'
  const [activeLevelId, setActiveLevelId] = useState(1);
  const [activeActivity, setActiveActivity] = useState(null);
  const [completionResult, setCompletionResult] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Persist to localStorage whenever progress changes (zero PII stored!)
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Stop speech when navigating between major screens
  const navigateTo = useCallback((nextScreen) => {
    stopSpeaking();
    setIsSpeaking(false);
    setScreen(nextScreen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSpeak = useCallback(
    (text) => {
      if (!progress.settings.voiceEnabled) return;
      speakText(text, {
        enabled: true,
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
      });
    },
    [progress.settings.voiceEnabled]
  );

  const handleStopSpeak = useCallback(() => {
    stopSpeaking();
    setIsSpeaking(false);
  }, []);

  const handleToggleSound = () => {
    const turningOn = !(progress.settings.soundEnabled || progress.settings.voiceEnabled);
    if (!turningOn) handleStopSpeak();
    setProgress((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        soundEnabled: turningOn,
        voiceEnabled: turningOn,
      },
    }));
  };

  const handleUpdateSetting = (key, value) => {
    if (key === 'voiceEnabled' && !value) handleStopSpeak();
    setProgress((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        [key]: value,
      },
    }));
  };

  const handleRecordEffort = useCallback(({ answered = 0, retries = 0, hints = 0 } = {}) => {
    setProgress((prev) => {
      const next = {
        ...prev,
        curiosityStats: {
          ...prev.curiosityStats,
          totalQuestionsAnswered: (prev.curiosityStats.totalQuestionsAnswered || 0) + answered,
          totalBraveTries: (prev.curiosityStats.totalBraveTries || 0) + retries,
          totalHintsUsed: (prev.curiosityStats.totalHintsUsed || 0) + hints,
        },
      };
      const { allBadgeIds } = computeEarnedBadges(next);
      return { ...next, badges: allBadgeIds };
    });
  }, []);

  const handleGuideInteraction = useCallback(() => {
    setProgress((prev) => {
      const next = {
        ...prev,
        curiosityStats: {
          ...prev.curiosityStats,
          totalGuideQuestions: (prev.curiosityStats.totalGuideQuestions || 0) + 1,
        },
      };
      const { allBadgeIds } = computeEarnedBadges(next);
      return { ...next, badges: allBadgeIds };
    });
  }, []);

  const handleSelectLevel = (levelId) => {
    playSfx('tap', progress.settings.soundEnabled);
    setActiveLevelId(levelId);
    setActiveActivity(null);
    navigateTo('lesson');
  };

  const handleFinishHowToPlay = (destination) => {
    playSfx('tap', progress.settings.soundEnabled);
    setProgress((prev) => ({ ...prev, seenHowToPlay: true }));
    if (destination === 'level') {
      const nextId = getNextUnlockedLevel(progress.completedLevels);
      setActiveLevelId(nextId);
      navigateTo('lesson');
    } else {
      navigateTo('topics');
    }
  };

  const handleFinishLevel = ({ level, stars, retries, hintsUsed }) => {
    playSfx('complete', progress.settings.soundEnabled);

    let earnedBadges = [];
    setProgress((prev) => {
      const existing = prev.completedLevels?.[level.id];
      const bestStars = Math.max(existing?.stars || 0, stars);

      const updatedCompleted = {
        ...prev.completedLevels,
        [level.id]: {
          stars: bestStars,
          completedAt: new Date().toISOString(),
          topic: level.topic,
          retries,
          hintsUsed,
        },
      };

      const nextStreak = updateForgivingStreak(prev.streak);
      const dateLabel = new Date().toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });

      const nextActivity = [
        {
          id: `${level.id}-${Date.now()}`,
          levelId: level.id,
          title: level.title,
          topic: level.topic,
          stars,
          dateLabel,
          timestamp: Date.now(),
        },
        ...(prev.recentActivity || []),
      ].slice(0, 25);

      const draft = {
        ...prev,
        completedLevels: updatedCompleted,
        streak: nextStreak,
        recentActivity: nextActivity,
      };

      const { allBadgeIds, newlyEarned } = computeEarnedBadges(draft);
      earnedBadges = newlyEarned;

      return {
        ...draft,
        badges: allBadgeIds,
      };
    });

    setCompletionResult({
      level,
      stars,
      retries,
      hintsUsed,
      newlyEarnedBadges: earnedBadges,
    });
    navigateTo('complete');
  };

  const handleResetProgress = () => {
    handleStopSpeak();
    const fresh = clearProgress();
    setProgress(fresh);
    setActiveLevelId(1);
    setCompletionResult(null);
  };

  const completedCount = Object.keys(progress.completedLevels || {}).length;
  const totalStars = getTotalStars(progress.completedLevels);
  const nextLevelId = getNextUnlockedLevel(progress.completedLevels);
  const activeLevel = LEVEL_MAP[activeLevelId] || LEVEL_MAP[1];
  const soundOn = progress.settings.soundEnabled || progress.settings.voiceEnabled;

  // Hide Pip during Parent View or while parent toggled AI guide off
  const showPipGuide =
    progress.settings.aiGuideEnabled && screen !== 'parent';

  return (
    <div className="app-shell">
      <TopBar
        totalStars={totalStars}
        streak={progress.streak}
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
        onGoHome={() => navigateTo('welcome')}
        onOpenParent={() => navigateTo('parent')}
        onOpenTrail={() => navigateTo('topics')}
        currentScreen={screen}
      />

      <main className="page-wrap">
        {screen === 'welcome' && (
          <WelcomeScreen
            completedCount={completedCount}
            nextLevelId={nextLevelId}
            streak={progress.streak}
            isSpeaking={isSpeaking}
            seenHowToPlay={progress.seenHowToPlay}
            onSpeakWelcome={() =>
              handleSpeak(
                'Hello explorer! Welcome to Wonder Trail! Play fun games, listen to questions, earn shiny stars, and explore Animals, Nature, Space, and Everyday Life with me, Pip!'
              )
            }
            onStartAdventure={() => handleSelectLevel(nextLevelId)}
            onHowToPlay={() => navigateTo('howto')}
            onChooseTopics={() => navigateTo('topics')}
          />
        )}

        {screen === 'howto' && (
          <HowToPlayScreen
            isSpeaking={isSpeaking}
            onSpeak={handleSpeak}
            onStartLevel1={() => handleFinishHowToPlay('level')}
            onGoTopics={() => handleFinishHowToPlay('topics')}
          />
        )}

        {screen === 'topics' && (
          <TopicsScreen
            completedLevels={progress.completedLevels}
            nextLevelId={nextLevelId}
            unlockAllPreview={progress.settings.unlockAllPreview}
            onSelectLevel={handleSelectLevel}
          />
        )}

        {screen === 'lesson' && activeLevel && (
          <LessonScreen
            level={activeLevel}
            autoRead={progress.settings.autoReadQuestions && progress.settings.voiceEnabled}
            soundEnabled={progress.settings.soundEnabled}
            isSpeaking={isSpeaking}
            onSpeak={handleSpeak}
            onStopSpeak={handleStopSpeak}
            onBackToTrail={() => navigateTo('topics')}
            onFinishLevel={handleFinishLevel}
            onActivityChange={setActiveActivity}
            onRecordEffort={handleRecordEffort}
          />
        )}

        {screen === 'complete' && completionResult && (
          <CompleteScreen
            result={completionResult}
            isSpeaking={isSpeaking}
            onSpeak={handleSpeak}
            onNextLevel={() => handleSelectLevel(Math.min(50, completionResult.level.id + 1))}
            onReplay={() => handleSelectLevel(completionResult.level.id)}
            onBackToTrail={() => navigateTo('topics')}
          />
        )}

        {screen === 'parent' && (
          <ParentScreen
            progress={progress}
            onUpdateSetting={handleUpdateSetting}
            onResetProgress={handleResetProgress}
            onBackHome={() => navigateTo('welcome')}
          />
        )}
      </main>

      <footer className="app-footer">
        Wonder Trail • Kid-Safe Prototype • No ads, no accounts, progress stays private on this device
      </footer>

      {showPipGuide && (
        <PipGuide
          enabled={progress.settings.aiGuideEnabled}
          topic={screen === 'lesson' ? activeLevel.topic : 'animals'}
          level={screen === 'lesson' ? activeLevel : null}
          currentActivity={screen === 'lesson' ? activeActivity : null}
          voiceEnabled={progress.settings.voiceEnabled}
          onSpeak={handleSpeak}
          onGuideInteraction={handleGuideInteraction}
        />
      )}
    </div>
  );
}
