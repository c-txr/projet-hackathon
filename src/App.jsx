import { useState } from 'react';
import LandingPage from './components/LandingPage';
import WelcomePage from './components/WelcomePage';
import PseudoChoice from './components/PseudoChoice';
import ThemeChoice from './components/ThemeChoice';
import WikiLesson from './components/WikiLesson';
import Quiz from './components/Quiz';
import ResultPage from './components/ResultPage';
import Dashboard from './components/Dashboard';
import AppShell from './components/AppShell';
import SettingsModal from './components/SettingsModal';
import { THEME_IDS, getThemeById } from './data/themesConfig';
import { useUserProgress } from './context/userProgressStore';
import { useSound } from './context/soundStore';

const STEP_TO_SECTION = {
  4: 'themes',
  5: 'lesson',
  6: 'quiz',
  7: 'result',
  8: 'profile',
};

function App() {
  const { userName, setUserName, addXP, resetProgress } = useUserProgress();
  const { startExperience, stopBackgroundMusic, playClick } = useSound();

  const [step, setStep] = useState(1);
  const [showSettings, setShowSettings] = useState(false);
  const [category, setCategory] = useState(THEME_IDS[0] || 'histoire');
  const [finalScore, setFinalScore] = useState(0);

  const activeTheme = getThemeById(category);

  const handleStartExperience = () => {
    startExperience();
    setStep(3);
  };

  const handleReset = () => {
    resetProgress();
    stopBackgroundMusic();
    setFinalScore(0);
    setCategory(THEME_IDS[0] || 'histoire');
    setShowSettings(false);
    setStep(1);
  };

  if (step === 1) {
    return <LandingPage onNext={() => setStep(2)} />;
  }

  if (step === 2) {
    return <WelcomePage onNext={handleStartExperience} />;
  }

  if (step === 3) {
    return (
      <PseudoChoice
        onNext={(name) => {
          setUserName(name);
          setStep(4);
        }}
      />
    );
  }

  return (
    <>
      <AppShell
        activeSection={STEP_TO_SECTION[step] || 'themes'}
        showRightRail={step !== 8}
        onNavigateThemes={() => setStep(4)}
        onNavigateProfile={() => setStep(8)}
        onOpenSettings={() => setShowSettings(true)}
      >
        {step === 4 && (
          <ThemeChoice
            pseudo={userName}
            onSelect={(themeId) => {
              setCategory(themeId);
              setStep(5);
            }}
          />
        )}

        {step === 5 && (
          <WikiLesson
            theme={category}
            onBack={() => setStep(4)}
            onReady={() => {
              playClick();
              setStep(6);
            }}
          />
        )}

        {step === 6 && activeTheme && (
          <Quiz
            questions={activeTheme.questions}
            category={activeTheme.id}
            title={activeTheme.title}
            isSettingsOpen={showSettings}
            onFinish={(score) => {
              setFinalScore(score);
              addXP(activeTheme.id, score);
              setStep(7);
            }}
            onQuit={() => setStep(4)}
          />
        )}

        {step === 7 && (
          <ResultPage
            score={finalScore}
            category={category}
            onRestart={() => setStep(4)}
            onOpenProfile={() => setStep(8)}
          />
        )}

        {step === 8 && <Dashboard onBack={() => setStep(4)} />}
      </AppShell>

      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        onReset={handleReset}
      />
    </>
  );
}

export default App;
