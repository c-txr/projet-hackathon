import { getResultBadgeForScore, getThemeById } from '../data/themesConfig';
import { useSound } from '../context/soundStore';
import './ResultPage.css';

export default function ResultPage({ score, category, onRestart }) {
  const { playClick } = useSound();
  const theme = getThemeById(category);
  const result = getResultBadgeForScore(category, score);

  return (
    <div className="screen-content">
      <main className="ecran-blanc">
        <div className="header-text">
          <h1 className="titre-principal">WIKI LEARN</h1>
          <h2 className="sous-titre" style={{ textTransform: 'capitalize' }}>
            {theme?.label || category}
          </h2>
        </div>

        <div className="container-mascotte">
          <div className="xp-badge-result">{score} XP</div>

          <img
            src={result.img}
            alt={result.name}
            className="mascotte-resultat-finale"
            loading="lazy"
          />
        </div>

        <footer className="felicitations-zone">
          <h3 className="badge-name-display">&laquo; {result.name} &raquo;</h3>
          <p className="message">{result.text}</p>

          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              playClick();
              onRestart();
            }}
          >
            CONTINUER
          </button>
        </footer>
      </main>
    </div>
  );
}
