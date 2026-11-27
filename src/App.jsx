import { useState } from 'react';
import LandingPage from './components/LandingPage';
import Accueil from './components/Accueil';
import PseudoChoice from './components/PseudoChoice';
import ThemeChoice from './components/ThemeChoice';
import WikiLesson from './components/WikiLesson';
import Quiz from './components/Quiz';
import ResultPage from './components/ResultPage';
import Dashboard from './components/Dashboard';
import { THEME_IDS, getThemeById } from './data/themesConfig';
import { useUserProgress } from './context/userProgressStore';
import { useSound } from './context/soundStore';
import './StyleGlobal.css';

function App() {
  const { userName, userXP, setUserName, addXP, resetProgress } =
    useUserProgress();
  const {
    isMusicMuted,
    isSfxMuted,
    startExperience,
    stopBackgroundMusic,
    toggleMusic,
    toggleSfx,
    playClick,
  } = useSound();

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

  return (
    <div className="App">
      <div className="phone-frame">
        {step >= 4 && step <= 6 && (
          <button
            type="button"
            className="settings-btn"
            aria-label="Ouvrir les paramètres"
            onClick={() => {
              playClick();
              setShowSettings(true);
            }}
          >
            ⚙️
          </button>
        )}

        {showSettings && (
          <div className="settings-modal-overlay">
            <div className="settings-modal-content">
              <h2>Paramètres</h2>

              <button
                type="button"
                className={`toggle-btn ${isMusicMuted ? 'muted' : 'active'}`}
                onClick={toggleMusic}
              >
                {isMusicMuted ? '🔈 Musique : OFF' : '🔊 Musique : ON'}
              </button>

              <button
                type="button"
                className={`toggle-btn ${isSfxMuted ? 'muted' : 'active'}`}
                onClick={toggleSfx}
              >
                {isSfxMuted
                  ? '🔈 Effets Sonores : OFF'
                  : '🔊 Effets Sonores : ON'}
              </button>

              <button
                type="button"
                className="toggle-btn reset-btn"
                onClick={handleReset}
              >
                🔄 Réinitialiser la partie
              </button>

              <button
                type="button"
                className="close-settings-btn"
                onClick={() => {
                  playClick();
                  setShowSettings(false);
                }}
              >
                Fermer ✖️
              </button>
            </div>
          </div>
        )}

        {step === 1 && <LandingPage onNext={() => setStep(2)} />}

        {step === 2 && <Accueil onNext={handleStartExperience} />}

        {step === 3 && (
          <PseudoChoice
            onNext={(name) => {
              setUserName(name);
              setStep(4);
            }}
          />
        )}

        {step === 4 && (
          <ThemeChoice
            pseudo={userName}
            onSelect={(themeId) => {
              setCategory(themeId);
              setStep(5);
            }}
            onOpenProfile={() => {
              playClick();
              setStep(8);
            }}
          />
        )}

        {step === 5 && (
          <WikiLesson
            theme={category}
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
          />
        )}

        {step === 8 && (
          <Dashboard
            userName={userName}
            userXP={userXP}
            onBack={() => setStep(4)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
