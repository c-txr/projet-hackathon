import { useState, useRef, useEffect } from 'react';
import { getThemeById } from '../data/themesConfig';
import { useSound } from '../context/soundStore';
import './Quiz.css';

export default function Quiz({ questions, category, title, onFinish, onQuit }) {
  const { playClick, playSuccess, playError, playWin } = useSound();

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [mood, setMood] = useState('neutre');
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showXP, setShowXP] = useState(false);

  const timersRef = useRef([]);

  useEffect(() => {
    const activeTimers = timersRef.current;
    return () => {
      activeTimers.forEach((id) => clearTimeout(id));
      activeTimers.length = 0;
    };
  }, []);

  const themeConfig = getThemeById(category);
  const progressWidth = ((index + 1) / questions.length) * 100;
  const currentQ = questions[index];

  const handleAnswer = (selectedIndex) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(selectedIndex);
    const isCorrect = selectedIndex === currentQ.correct;
    const pointsGagnes = isCorrect ? 50 : 0;
    const nextScore = score + pointsGagnes;

    if (isCorrect) {
      playSuccess();
      setMood('success');
      setScore(nextScore);
      setShowXP(true);
    } else {
      playError();
      setMood('error');
    }

    const timerId = setTimeout(() => {
      setSelectedAnswer(null);
      setMood('idle');
      setShowXP(false);

      if (index + 1 < questions.length) {
        setIndex((prev) => prev + 1);
      } else {
        playWin();
        onFinish(nextScore);
      }
    }, 1500);
    timersRef.current.push(timerId);
  };

  const handleQuit = () => {
    playClick();
    const timerId = setTimeout(() => {
      onQuit();
    }, 250);
    timersRef.current.push(timerId);
  };

  return (
    <div className="screen-content">
      <header style={{ position: 'relative', width: '100%' }}>
        <button
          type="button"
          aria-label="Quitter le quiz"
          onClick={handleQuit}
          style={{
            position: 'absolute',
            left: '0',
            top: '0',
            background: 'none',
            border: 'none',
            fontSize: '1.5rem',
            cursor: 'pointer',
            zIndex: 50,
          }}
        >
          ✖️
        </button>
        <h1 className="main-title">WIKI LEARN</h1>
        <h2 className="subtitle" style={{ textTransform: 'capitalize' }}>
          {themeConfig?.label || category} : {title}
        </h2>
      </header>

      <div className="visual-container">
        <img
          loading="lazy"
          src={themeConfig?.quizImage || '/assets/mascotte.png'}
          alt={themeConfig?.quizImageAlt || title}
          className="main-img"
        />

        <img
          src={
            mood === 'success'
              ? '/assets/mascotte-cheerleader.png'
              : mood === 'error'
                ? '/assets/cheerleader-sad.png'
                : '/assets/teaching.png'
          }
          alt="Wiki Mascotte"
          className={`mascot ${mood}`}
        />
      </div>

      <h2 className="question">{currentQ.question}</h2>

      <div className="answers-container">
        {currentQ.options.map((option, i) => {
          let buttonClass = '';
          if (selectedAnswer !== null) {
            if (i === currentQ.correct) {
              buttonClass = 'correct';
            } else if (i === selectedAnswer) {
              buttonClass = 'incorrect';
            }
          }
          return (
            <button
              type="button"
              key={i}
              className={`answer-btn ${buttonClass}`}
              onClick={() => handleAnswer(i)}
              disabled={selectedAnswer !== null}
            >
              {option}
            </button>
          );
        })}
        {showXP && <div className="xp-bonus">+50 XP !</div>}
        <div className="progress-container">
          <div
            className="progress-bar"
            style={{ width: `${progressWidth}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}
