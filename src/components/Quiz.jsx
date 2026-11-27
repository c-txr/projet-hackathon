import { useState, useRef, useEffect, useCallback } from 'react';
import { getThemeById } from '../data/themesConfig';
import { useSound } from '../context/soundStore';
import styles from './Quiz.module.css';

export default function Quiz({
  questions,
  category,
  title,
  onFinish,
  onQuit,
  isSettingsOpen = false,
}) {
  const { playClick, playSuccess, playError, playWin } = useSound();

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const nextButtonRef = useRef(null);
  const feedbackBoxRef = useRef(null);

  const themeConfig = getThemeById(category);
  const currentQ = questions[index];
  const isAnswered = selectedAnswer !== null;
  const isCorrectAnswer = isAnswered && selectedAnswer === currentQ.correct;
  const isLastQuestion = index + 1 >= questions.length;
  const mood = !isAnswered ? 'idle' : isCorrectAnswer ? 'success' : 'error';
  const progressPercent = Math.round(((index + 1) / questions.length) * 100);

  const handleAnswer = useCallback(
    (selectedIndex) => {
      if (selectedAnswer !== null) return;
      setSelectedAnswer(selectedIndex);

      if (selectedIndex === currentQ.correct) {
        playSuccess();
        setScore((prev) => prev + 50);
      } else {
        playError();
      }
    },
    [selectedAnswer, currentQ.correct, playSuccess, playError]
  );

  const handleNext = useCallback(() => {
    if (selectedAnswer === null) return;

    if (!isLastQuestion) {
      playClick();
      setSelectedAnswer(null);
      setIndex((prev) => prev + 1);
    } else {
      playWin();
      onFinish(score);
    }
  }, [selectedAnswer, isLastQuestion, playClick, playWin, onFinish, score]);

  const handleQuit = () => {
    playClick();
    onQuit();
  };

  useEffect(() => {
    if (!isAnswered) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (typeof feedbackBoxRef.current?.scrollIntoView === 'function') {
      feedbackBoxRef.current.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'nearest',
      });
    }

    nextButtonRef.current?.focus({ preventScroll: true });
  }, [isAnswered]);

  useEffect(() => {
    if (isSettingsOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      const tag = event.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (selectedAnswer === null) {
        if (event.key >= '1' && event.key <= '4') {
          const optionIndex = Number(event.key) - 1;
          if (optionIndex < currentQ.options.length) {
            event.preventDefault();
            handleAnswer(optionIndex);
          }
        }
      } else if (event.key === 'Enter') {
        event.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isSettingsOpen,
    selectedAnswer,
    currentQ.options.length,
    handleAnswer,
    handleNext,
  ]);

  return (
    <section className={styles.container} aria-labelledby="quiz-question-title">
      <header className={styles.header}>
        <button
          type="button"
          className={styles.quitBtn}
          aria-label="Quitter le quiz et revenir aux thèmes"
          onClick={handleQuit}
        >
          ✕
        </button>

        <div className={styles.headerTitles}>
          <p className={styles.brandTitle}>WIKI LEARN</p>
          <p className={styles.subtitle}>
            {themeConfig?.label || category} : {title}
          </p>
        </div>

        <span
          className={styles.counter}
          aria-label={`Question ${index + 1} sur ${questions.length}`}
        >
          {index + 1} / {questions.length}
        </span>
      </header>

      <div className={styles.visualContainer}>
        <img
          loading="lazy"
          src={themeConfig?.quizImage || '/assets/mascotte.png'}
          alt={themeConfig?.quizImageAlt || title}
          className={styles.mainImg}
        />

        <img
          src={
            mood === 'success'
              ? '/assets/mascotte-cheerleader.png'
              : mood === 'error'
                ? '/assets/cheerleader-sad.png'
                : '/assets/teaching.png'
          }
          alt=""
          aria-hidden="true"
          className={`${styles.mascot} ${styles[mood]}`}
        />
      </div>

      <h1 id="quiz-question-title" className={styles.question}>
        {currentQ.question}
      </h1>

      <div
        className={styles.answersList}
        role="group"
        aria-label="Choix de réponses"
      >
        {currentQ.options.map((option, i) => {
          let stateClass = '';
          let statusIcon = null;

          if (isAnswered) {
            if (i === currentQ.correct) {
              stateClass = styles.answerCorrect;
              statusIcon = '✓';
            } else if (i === selectedAnswer) {
              stateClass = styles.answerIncorrect;
              statusIcon = '✕';
            } else {
              stateClass = styles.answerDimmed;
            }
          }

          return (
            <button
              key={i}
              type="button"
              className={`${styles.answerBtn} ${stateClass}`}
              onClick={() => handleAnswer(i)}
              disabled={isAnswered}
            >
              <span className={styles.keyHint} aria-hidden="true">
                {i + 1}
              </span>
              <span className={styles.answerLabel}>{option}</span>
              {statusIcon && (
                <span className={styles.statusIcon} aria-hidden="true">
                  {statusIcon}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {isCorrectAnswer && (
        <div className={styles.xpBonus} aria-hidden="true">
          +50 XP !
        </div>
      )}

      {isAnswered && (
        <div
          ref={feedbackBoxRef}
          className={`${styles.feedbackBox} ${isCorrectAnswer ? styles.feedbackSuccess : styles.feedbackError}`}
          role="status"
          aria-live="polite"
        >
          <div className={styles.feedbackTextWrap}>
            <p className={styles.feedbackLead}>
              {isCorrectAnswer
                ? 'Bonne réponse !'
                : `Bonne réponse : ${currentQ.options[currentQ.correct]}`}
            </p>
            {currentQ.feedback && (
              <p className={styles.feedbackBody}>{currentQ.feedback}</p>
            )}
          </div>

          <button
            ref={nextButtonRef}
            type="button"
            className={styles.nextBtn}
            onClick={handleNext}
          >
            {isLastQuestion ? 'Voir le résultat →' : 'Suivant →'}
          </button>
        </div>
      )}

      <p className={styles.keyboardTip}>
        Clavier : touches <kbd>1</kbd>–<kbd>4</kbd> pour répondre,{' '}
        <kbd>Entrée</kbd> pour continuer.
      </p>

      <div
        className={styles.progressTrack}
        role="progressbar"
        aria-label="Progression du quiz"
        aria-valuenow={index + 1}
        aria-valuemin={1}
        aria-valuemax={questions.length}
      >
        <div
          className={styles.progressBar}
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </section>
  );
}
