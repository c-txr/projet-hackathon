import { useState, useEffect } from 'react';
import { getThemeById } from '../data/themesConfig';
import { useSound } from '../context/soundStore';
import styles from './WikiLesson.module.css';

export default function WikiLesson({ theme, onReady, onBack }) {
  const { playClick } = useSound();
  const [lessonState, setLessonState] = useState({ theme: null, data: null });

  const themeConfig = getThemeById(theme);
  const wikiTitle = themeConfig?.wikiTitle || theme;
  const loading = lessonState.theme !== theme;
  const lesson = loading ? null : lessonState.data;

  useEffect(() => {
    const controller = new AbortController();

    fetch(
      `https://fr.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiTitle)}`,
      { signal: controller.signal }
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setLessonState({ theme, data });
      })
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setLessonState({ theme, data: null });
      });

    return () => controller.abort();
  }, [theme, wikiTitle]);

  return (
    <article className={styles.container} aria-labelledby="lesson-heading">
      <div className={styles.topBar}>
        {onBack && (
          <button
            type="button"
            className={styles.backLink}
            onClick={() => {
              playClick();
              onBack();
            }}
          >
            ← Retour aux thèmes
          </button>
        )}
        <span className={styles.categoryTag}>
          {themeConfig?.label || theme}
        </span>
      </div>

      <div className={styles.articleCard}>
        <header className={styles.articleHeader}>
          <p className={styles.sourceNote}>Extrait encyclopédique · Wikipédia</p>
          <h1 id="lesson-heading" className={styles.articleTitle}>
            {lesson?.title || themeConfig?.title || theme}
          </h1>
          {lesson?.description && (
            <p className={styles.articleDesc}>{lesson.description}</p>
          )}
        </header>

        {loading ? (
          <div className={styles.loadingState} role="status" aria-live="polite">
            <span className={styles.loadingSpinner} aria-hidden="true" />
            <p>Chargement de l&apos;article Wikipédia...</p>
          </div>
        ) : (
          <div className={styles.articleBody}>
            {lesson?.thumbnail?.source && (
              <figure className={styles.figure}>
                <img
                  src={lesson.thumbnail.source}
                  alt={`Illustration de ${lesson.title}`}
                  className={styles.thumbnail}
                />
                <figcaption className={styles.figcaption}>
                  {lesson.title}
                </figcaption>
              </figure>
            )}

            <div className={styles.prose}>
              <p>
                {lesson?.extract ||
                  "Impossible de charger le résumé Wikipédia pour le moment. Tu peux tout de même lancer le quiz pour tester tes connaissances !"}
              </p>
            </div>
          </div>
        )}
      </div>

      <footer className={styles.ctaBar}>
        <div className={styles.ctaInfo}>
          <img
            src="/assets/mascotte-reading.gif"
            alt=""
            aria-hidden="true"
            className={styles.miniMascot}
          />
          <div>
            <p className={styles.ctaTitle}>Prêt à tester tes acquis ?</p>
            <p className={styles.ctaMeta}>
              {themeConfig?.questions?.length || 5} questions · +50 XP par bonne
              réponse
            </p>
          </div>
        </div>

        <button
          type="button"
          className={styles.quizBtn}
          disabled={loading}
          onClick={onReady}
        >
          Passer au quiz →
        </button>
      </footer>
    </article>
  );
}
