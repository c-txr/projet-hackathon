import { useState, useEffect } from 'react';
import { getThemeById } from '../data/themesConfig';
import './WikiLesson.css';

export default function WikiLesson({ theme, onReady }) {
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

  if (loading) {
    return <div className="loading">Chargement du savoir... 🧠</div>;
  }

  return (
    <div className="screen-content">
      <header className="course-header">
        <h1 className="main-title">WIKI LEARN</h1>
        <h2 className="subtitle">
          Apprends-en plus sur: {lesson?.title || themeConfig?.title}
        </h2>
      </header>
      <main className="course-content">
        {lesson?.thumbnail && (
          <img
            src={lesson.thumbnail.source}
            width="130"
            alt={`Illustration : ${lesson.title}`}
          />
        )}
        <p>{lesson?.extract || 'Oups, aucun résumé trouvé...'}</p>
      </main>
      <footer className="course-footer">
        <img
          src="/assets/mascotte-reading.gif"
          alt="Wiki Reading"
          className="mini-mascot"
        />
        <button type="button" className="btn-quiz" onClick={onReady}>
          Passer au quiz
        </button>
      </footer>
    </div>
  );
}
