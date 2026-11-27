import { useState, useEffect } from 'react';
import { getThemeById } from '../data/themesConfig';
import { useSound } from '../context/soundStore';
import {
  fetchWikipediaSummary,
  getWikipediaArticleUrl,
} from '../services/wikipedia';
import styles from './WikiLesson.module.css';

export default function WikiLesson({ theme, onReady, onBack }) {
  const { playClick } = useSound();
  const [retryCount, setRetryCount] = useState(0);
  const [requestState, setRequestState] = useState({
    key: null,
    data: null,
    error: null,
  });

  const themeConfig = getThemeById(theme);
  const wikiTitle = themeConfig?.wikiTitle || theme;
  const requestKey = `${theme}:${retryCount}`;
  const loading = requestState.key !== requestKey;
  const lesson = loading ? null : requestState.data;
  const error = loading ? null : requestState.error;

  useEffect(() => {
    const controller = new AbortController();

    fetchWikipediaSummary(wikiTitle, {
      signal: controller.signal,
      bypassCache: retryCount > 0,
    })
      .then((data) => {
        setRequestState({ key: requestKey, data, error: null });
      })
      .catch((err) => {
        if (err?.name === 'AbortError') return;
        setRequestState({
          key: requestKey,
          data: null,
          error:
            err?.message ||
            "Impossible de charger le résumé Wikipédia pour le moment.",
        });
      });

    return () => controller.abort();
  }, [wikiTitle, retryCount, requestKey]);

  const articleUrl = lesson?.pageUrl || getWikipediaArticleUrl(wikiTitle);

  return (
    <article className={styles.container} aria-labelledby="lesson-heading">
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
            ← Thèmes
          </button>
        )}

        <h1 className={styles.brandTitle}>WIKI LEARN</h1>
        <h2 id="lesson-heading" className={styles.subtitle}>
          Apprends-en plus sur{'\u00A0'}:{' '}
          {lesson?.title || themeConfig?.title || theme}
        </h2>
      </header>

      <div className={styles.body}>
        {loading && (
          <div
            className={styles.skeletonLayout}
            role="status"
            aria-live="polite"
            aria-label="Chargement de l'article Wikipédia"
          >
            <div className={styles.skeletonMedia} />
            <div className={styles.skeletonLines}>
              <div className={`${styles.skeletonLine} ${styles.skeletonWide}`} />
              <div className={`${styles.skeletonLine} ${styles.skeletonFull}`} />
              <div className={`${styles.skeletonLine} ${styles.skeletonFull}`} />
              <div className={`${styles.skeletonLine} ${styles.skeletonMed}`} />
              <div className={`${styles.skeletonLine} ${styles.skeletonShort}`} />
            </div>
          </div>
        )}

        {!loading && error && (
          <div className={styles.errorBox} role="alert">
            <p className={styles.errorTitle}>
              Impossible de charger l&apos;article Wikipédia
            </p>
            <p className={styles.errorText}>{error}</p>
            <div className={styles.errorActions}>
              <button
                type="button"
                className={styles.retryBtn}
                onClick={() => {
                  playClick();
                  setRetryCount((prev) => prev + 1);
                }}
              >
                Réessayer
              </button>
              <a
                href={articleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.externalLink}
              >
                Ouvrir sur Wikipédia ↗
              </a>
            </div>
          </div>
        )}

        {!loading && !error && (
          <>
            <div className={styles.articleContent}>
              {lesson?.thumbnail?.source && (
                <figure className={styles.figure}>
                  <img
                    src={lesson.thumbnail.source}
                    alt={`Illustration de ${lesson.title}`}
                    className={styles.thumbnail}
                  />
                </figure>
              )}

              <p className={styles.extract}>
                {lesson?.extract ||
                  'Aucun résumé disponible pour cet article.'}
              </p>
            </div>

            <div className={styles.sourceRow}>
              <a
                href={articleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.externalLink}
              >
                Lire l&apos;article complet sur Wikipédia ↗
              </a>
            </div>
          </>
        )}
      </div>

      <footer className={styles.footer}>
        <img
          src="/assets/mascotte-reading.gif"
          alt=""
          aria-hidden="true"
          className={styles.miniMascot}
        />
        <button
          type="button"
          className={styles.quizBtn}
          disabled={loading}
          onClick={onReady}
        >
          Passer au quiz
        </button>
      </footer>
    </article>
  );
}
