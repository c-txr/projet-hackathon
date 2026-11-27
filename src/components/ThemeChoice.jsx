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
        <h1 id="theme-choice-title" className={styles.title}>
          {pseudo
            ? `${pseudo}, par quoi souhaites-tu commencer\u00A0?`
            : 'Par quoi souhaites-tu commencer\u00A0?'}
        </h1>
      </header>

      <div className={styles.grid}>
        {THEMES_LIST.map((theme) => {
          const xp = userXP[theme.id] || 0;

          return (
            <button
              key={theme.id}
              type="button"
              className={styles.item}
              onClick={() => {
                playClick();
                onSelect(theme.id);
              }}
            >
              <img
                src={theme.cardImage}
                alt=""
                aria-hidden="true"
                className={styles.mascotImg}
              />

              <div className={styles.textBlock}>
                <span className={styles.themeName}>{theme.label}</span>
                <span className={styles.themeTopic}>{theme.title}</span>
              </div>

              <span className={styles.xpTag}>{xp} XP</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
