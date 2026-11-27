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
      colors: ['#3366cc', '#00af89', '#f1c40f', '#2ecc71'],
    });
  }, [score]);

  return (
    <section className={styles.container} aria-labelledby="result-heading">
      <header className={styles.header}>
        <h1 id="result-heading" className={styles.brandTitle}>
          WIKI LEARN
        </h1>
        <h2 className={styles.subtitle}>{theme?.label || category}</h2>
      </header>

      <div className={styles.mascotWrap}>
        <span className={styles.xpBadge}>{score} XP</span>
        <img
          src={result.img}
          alt={`Badge ${result.name}`}
          className={styles.mascotImg}
        />
      </div>

      <div className={styles.copy}>
        <h3 className={styles.badgeName}>&laquo; {result.name} &raquo;</h3>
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
          CONTINUER
        </button>

        {onOpenProfile && (
          <button
            type="button"
            className={styles.profileLink}
            onClick={() => {
              playClick();
              onOpenProfile();
            }}
          >
            Voir ma collection de badges
          </button>
        )}
      </div>
    </section>
  );
}
