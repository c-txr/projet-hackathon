import { THEMES_LIST } from '../data/themesConfig';
import { useUserProgress } from '../context/userProgressStore';
import { useSound } from '../context/soundStore';
import styles from './ThemeChoice.module.css';

export default function ThemeChoice({ pseudo, onSelect }) {
  const { userXP } = useUserProgress();
  const { playClick } = useSound();

  return (
    <section className={styles.container} aria-labelledby="theme-choice-title">
      <header className={styles.header}>
        <p className={styles.kicker}>Parcours d&apos;apprentissage</p>
        <h1 id="theme-choice-title" className={styles.title}>
          {pseudo ? `${pseudo}, par quoi souhaites-tu commencer ?` : 'Choisis une thématique'}
        </h1>
        <p className={styles.subtitle}>
          Sélectionne un sujet pour découvrir son article Wikipédia puis valider
          tes acquis en 5 questions.
        </p>
      </header>

      <div className={styles.grid}>
        {THEMES_LIST.map((theme) => {
          const xp = userXP[theme.id] || 0;
          const maxTier =
            theme.badges[theme.badges.length - 1]?.xpRequired || 250;
          const progressPct = Math.min(100, Math.round((xp / maxTier) * 100));

          return (
            <button
              key={theme.id}
              type="button"
              className={styles.card}
              onClick={() => {
                playClick();
                onSelect(theme.id);
              }}
            >
              <div className={styles.cardTop}>
                <span className={styles.xpBadge}>{xp} XP</span>
                <span className={styles.questionCount}>
                  {theme.questions.length} questions
                </span>
              </div>

              <div className={styles.mediaWrap}>
                <img
                  src={theme.cardImage}
                  alt=""
                  aria-hidden="true"
                  className={styles.cardImg}
                />
              </div>

              <div className={styles.cardBody}>
                <h2 className={styles.themeName}>{theme.label}</h2>
                <p className={styles.themeTopic}>{theme.title}</p>
              </div>

              <div className={styles.cardFooter}>
                <div className={styles.progressTrack} aria-hidden="true">
                  <div
                    className={styles.progressFill}
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <span className={styles.ctaHint}>Lire &amp; jouer →</span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
