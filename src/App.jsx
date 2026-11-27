import { useState, useEffect } from 'react';
import {
  Routes,
  Route,
  Navigate,
  Outlet,
  useNavigate,
  useParams,
  useLocation,
  useOutletContext,
} from 'react-router-dom';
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
import { getThemeById } from './data/themesConfig';
import { useUserProgress } from './context/userProgressStore';
import { useSound } from './context/soundStore';

function getActiveSection(pathname) {
  if (pathname.startsWith('/profile')) return 'profile';
  if (pathname.startsWith('/lesson/')) return 'lesson';
  if (pathname.startsWith('/quiz/')) return 'quiz';
  if (pathname.startsWith('/result/')) return 'result';
  return 'themes';
}

function RootEntry() {
  const { userName } = useUserProgress();
  const navigate = useNavigate();

  if (userName) {
    return <Navigate to="/themes" replace />;
  }

  return <LandingPage onNext={() => navigate('/welcome', { replace: true })} />;
}

function WelcomeRoute() {
  const { userName } = useUserProgress();
  const { startExperience } = useSound();
  const navigate = useNavigate();

  return (
    <WelcomePage
      onNext={() => {
        startExperience();
        navigate(userName ? '/themes' : '/pseudo');
      }}
    />
  );
}

function PseudoRoute() {
  const { setUserName } = useUserProgress();
  const { ensureBackgroundMusic } = useSound();
  const navigate = useNavigate();

  return (
    <PseudoChoice
      onNext={(name) => {
        setUserName(name);
        ensureBackgroundMusic();
        navigate('/themes', { replace: true });
      }}
    />
  );
}

function ProtectedAppLayout() {
  const { userName, resetProgress } = useUserProgress();
  const { ensureBackgroundMusic, stopBackgroundMusic } = useSound();
  const navigate = useNavigate();
  const location = useLocation();
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    if (userName) {
      ensureBackgroundMusic();
    }
  }, [userName, ensureBackgroundMusic]);

  if (!userName) {
    return <Navigate to="/pseudo" replace />;
  }

  const activeSection = getActiveSection(location.pathname);

  const handleReset = () => {
    resetProgress();
    stopBackgroundMusic();
    setShowSettings(false);
    navigate('/', { replace: true });
  };

  return (
    <>
      <AppShell
        activeSection={activeSection}
        showRightRail={activeSection !== 'profile'}
        onNavigateThemes={() => navigate('/themes')}
        onNavigateProfile={() => navigate('/profile')}
        onOpenSettings={() => setShowSettings(true)}
      >
        <Outlet context={{ isSettingsOpen: showSettings }} />
      </AppShell>

      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        onReset={handleReset}
      />
    </>
  );
}

function ThemesRoute() {
  const { userName } = useUserProgress();
  const navigate = useNavigate();

  return (
    <ThemeChoice
      pseudo={userName}
      onSelect={(themeId) => navigate(`/lesson/${themeId}`)}
    />
  );
}

function LessonRoute() {
  const { themeId } = useParams();
  const { playClick } = useSound();
  const navigate = useNavigate();
  const theme = getThemeById(themeId);

  if (!theme) {
    return <Navigate to="/themes" replace />;
  }

  return (
    <WikiLesson
      theme={theme.id}
      onBack={() => navigate('/themes')}
      onReady={() => {
        playClick();
        navigate(`/quiz/${theme.id}`);
      }}
    />
  );
}

function QuizRoute() {
  const { themeId } = useParams();
  const { addXP } = useUserProgress();
  const navigate = useNavigate();
  const { isSettingsOpen } = useOutletContext() || { isSettingsOpen: false };
  const theme = getThemeById(themeId);

  if (!theme) {
    return <Navigate to="/themes" replace />;
  }

  return (
    <Quiz
      key={theme.id}
      questions={theme.questions}
      category={theme.id}
      title={theme.title}
      isSettingsOpen={isSettingsOpen}
      onFinish={(score) => {
        addXP(theme.id, score);
        navigate(`/result/${theme.id}`, {
          state: { score },
          replace: true,
        });
      }}
      onQuit={() => navigate('/themes')}
    />
  );
}

function ResultRoute() {
  const { themeId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const theme = getThemeById(themeId);
  const score = location.state?.score;

  if (!theme || typeof score !== 'number') {
    return <Navigate to="/themes" replace />;
  }

  return (
    <ResultPage
      score={score}
      category={theme.id}
      onRestart={() => navigate('/themes')}
      onOpenProfile={() => navigate('/profile')}
    />
  );
}

function ProfileRoute() {
  const navigate = useNavigate();
  return <Dashboard onBack={() => navigate('/themes')} />;
}

function FallbackRedirect() {
  const { userName } = useUserProgress();
  return <Navigate to={userName ? '/themes' : '/welcome'} replace />;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<RootEntry />} />
      <Route path="/welcome" element={<WelcomeRoute />} />
      <Route path="/pseudo" element={<PseudoRoute />} />

      <Route element={<ProtectedAppLayout />}>
        <Route path="/themes" element={<ThemesRoute />} />
        <Route path="/lesson/:themeId" element={<LessonRoute />} />
        <Route path="/quiz/:themeId" element={<QuizRoute />} />
        <Route path="/result/:themeId" element={<ResultRoute />} />
        <Route path="/profile" element={<ProfileRoute />} />
      </Route>

      <Route path="*" element={<FallbackRedirect />} />
    </Routes>
  );
}

export default App;
