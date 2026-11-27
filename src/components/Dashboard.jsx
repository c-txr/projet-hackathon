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
  const collectionPercent =
    totalBadges > 0 ? Math.round((unlockedBadges / totalBadges) * 100) : 0;

  return (
    <section className={styles.container} aria-labelledby="dashboard-title">
      <div className={styles.profileCard}>
        <div className={styles.profileTop}>
          <div className={styles.identity}>
            <div className={styles.avatar} aria-hidden="true">
              {(userName || 'W').charAt(0).toUpperCase()}
            </div>
            <div>
              <p className={styles.kicker}>Profil explorateur</p>
              <h1 id="dashboard-title" className={styles.title}>
                {userName || 'Apprenant'}
              </h1>
            </div>
          </div>

          {onBack && (
            <button
              type="button"
              className={styles.backBtn}
              onClick={() => {
                playClick();
                onBack();
              }}
            >
              ← Thèmes
            </button>
          )}
        </div>

        <div className={styles.statsRow}>
          <div className={styles.statBox}>
            <span className={styles.statValue}>{totalXP} XP</span>
            <span className={styles.statLabel}>Expérience totale</span>
          </div>
          <div className={styles.statBox}>
            <span className={styles.statValue}>
              {unlockedBadges} / {totalBadges}
            </span>
            <span className={styles.statLabel}>Badges débloqués</span>
          </div>
          <div className={styles.statBox}>
            <span className={styles.statValue}>{collectionPercent}%</span>
            <span className={styles.statLabel}>Collection complétée</span>
          </div>
        </div>
      </div>

      <div className={styles.themesList}>
        {THEMES_LIST.map((theme) => {
          const categoryXP = userXP[theme.id] || 0;
          const maxTier =
            theme.badges[theme.badges.length - 1]?.xpRequired || 250;
          const pct = Math.min(100, Math.round((categoryXP / maxTier) * 100));

          return (
            <section
              key={theme.id}
              className={styles.themeSection}
              aria-labelledby={`section-${theme.id}`}
            >
              <div className={styles.sectionHeader}>
                <div>
                  <h2 id={`section-${theme.id}`} className={styles.sectionTitle}>
                    {theme.label}
                  </h2>
                  <p className={styles.sectionTopic}>{theme.title}</p>
                </div>
                <span className={styles.sectionXp}>
                  {categoryXP} / {maxTier} XP
                </span>
              </div>

              <div
                className={styles.progressTrack}
                role="progressbar"
                aria-label={`Progression ${theme.label}`}
                aria-valuenow={categoryXP}
                aria-valuemin={0}
                aria-valuemax={maxTier}
              >
                <div
                  className={styles.progressFill}
                  style={{ width: `${pct}%` }}
                />
              </div>

              <div className={styles.badgeGrid}>
                {theme.badges.map((badge) => {
                  const isUnlocked = categoryXP >= badge.xpRequired;
                  return (
                    <article
                      key={`${theme.id}-${badge.xpRequired}`}
                      className={`${styles.badgeCard} ${isUnlocked ? styles.unlocked : styles.locked}`}
                    >
                      <span className={styles.badgeStatus}>
                        {isUnlocked ? '✓ Débloqué' : '🔒 Verrouillé'}
                      </span>
                      <img
                        src={badge.img}
                        alt={badge.name}
                        loading="lazy"
                        className={styles.badgeImg}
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
