import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { getResultBadgeForScore, getThemeById } from '../data/themesConfig';
import { useSound } from '../context/soundStore';
import styles from './ResultPage.module.css';

export default function ResultPage({
  score,
  category,
  onRestart,
  onOpenProfile,
}) {
  const { playClick } = useSound();
  const theme = getThemeById(category);
  const result = getResultBadgeForScore(category, score);
  const maxScore = (theme?.questions?.length || 5) * 50;

  useEffect(() => {
    if (score < 100 || typeof window === 'undefined') return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    confetti({
      particleCount: 75,
      spread: 68,
      origin: { y: 0.6 },
      colors: ['#3366cc', '#00af89', '#f0c040', '#88a3e8'],
    });
  }, [score]);

  return (
    <section className={styles.container} aria-labelledby="result-heading">
      <div className={styles.card}>
        <header className={styles.header}>
          <span className={styles.categoryTag}>{theme?.label || category}</span>
          <h1 id="result-heading" className={styles.title}>
            Quiz terminé !
          </h1>
          <p className={styles.subtitle}>
            {theme?.title} · Score obtenu : {score} / {maxScore} XP
          </p>
        </header>

        <div className={styles.mascotStage}>
          <span className={styles.xpBadge}>+{score} XP</span>
          <img
            src={result.img}
            alt={`Badge ${result.name}`}
            className={styles.mascotImg}
          />
        </div>

        <div className={styles.badgeDetails}>
          <p className={styles.badgeEyebrow}>Rang obtenu</p>
          <h2 className={styles.badgeName}>&laquo; {result.name} &raquo;</h2>
          <p className={styles.message}>{result.text}</p>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.primaryBtn}
            onClick={() => {
              playClick();
              onRestart();
            }}
          >
            Choisir un autre thème
          </button>

          {onOpenProfile && (
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => {
                playClick();
                onOpenProfile();
              }}
            >
              Voir mes badges
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
