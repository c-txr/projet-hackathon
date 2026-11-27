import { THEMES_LIST } from '../data/themesConfig';
import { useUserProgress } from '../context/userProgressStore';
import { useSound } from '../context/soundStore';
import styles from './Dashboard.module.css';

export default function Dashboard({ onBack }) {
  const { userName, userXP, totalXP } = useUserProgress();
  const { playClick } = useSound();

  const totalBadges = THEMES_LIST.reduce(
    (sum, theme) => sum + theme.badges.length,
    0
  );
  const unlockedBadges = THEMES_LIST.reduce((sum, theme) => {
    const xp = userXP[theme.id] || 0;
    return sum + theme.badges.filter((b) => xp >= b.xpRequired).length;
  }, 0);

  return (
    <section className={styles.container} aria-labelledby="dashboard-title">
      <header className={styles.header}>
        {onBack && (
          <button
            type="button"
            className={styles.backBtn}
            aria-label="Retour au choix des thèmes"
            onClick={() => {
              playClick();
              onBack();
            }}
          >
            ✕
          </button>
        )}

        <h1 id="dashboard-title" className={styles.brandTitle}>
          PROFIL
        </h1>
        <p className={styles.subtitle}>
          {userName || 'Apprenant'} — {totalXP} XP Total
        </p>
        <p className={styles.badgeCount}>
          {unlockedBadges} / {totalBadges} badges débloqués
        </p>
      </header>

      <div className={styles.sections}>
        {THEMES_LIST.map((theme) => {
          const categoryXP = userXP[theme.id] || 0;

          return (
            <section
              key={theme.id}
              className={styles.categorySection}
              aria-labelledby={`section-${theme.id}`}
            >
              <h2 id={`section-${theme.id}`} className={styles.categoryTitle}>
                {theme.label} ({categoryXP} XP)
              </h2>

              <div className={styles.mascotGrid}>
                {theme.badges.map((badge) => {
                  const isUnlocked = categoryXP >= badge.xpRequired;
                  return (
                    <article
                      key={`${theme.id}-${badge.xpRequired}`}
                      className={`${styles.mascotCard} ${isUnlocked ? styles.unlocked : styles.locked}`}
                    >
                      <img
                        src={badge.img}
                        alt={badge.name}
                        loading="lazy"
                        className={styles.mascotImg}
                      />
                      <h3 className={styles.badgeName}>{badge.name}</h3>
                      <p className={styles.badgeXp}>{badge.xpRequired} XP</p>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
