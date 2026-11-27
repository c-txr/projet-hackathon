import { THEMES_LIST } from '../data/themesConfig';
import { computeTotalXP } from '../context/userProgressStore';
import { useSound } from '../context/soundStore';
import './Dashboard.css';

export default function Dashboard({ userName, userXP, onBack }) {
  const { playClick } = useSound();
  const totalScore = computeTotalXP(userXP);

  return (
    <div className="screen-content dashboard-container">
      <header style={{ position: 'relative', width: '100%' }}>
        <button
          type="button"
          aria-label="Retour au choix des thèmes"
          onClick={() => {
            playClick();
            onBack();
          }}
          className="back-btn"
        >
          ✖️
        </button>
        <h1 className="main-title">PROFIL</h1>
        <h2 className="subtitle" style={{ textTransform: 'capitalize' }}>
          {userName} - {totalScore} XP Total
        </h2>
      </header>

      <div className="collection-scroll">
        {THEMES_LIST.map((theme) => {
          const categoryXP = userXP[theme.id] || 0;
          return (
            <div key={theme.id} className="category-section">
              <h3 className="category-title">
                {theme.label} ({categoryXP} XP)
              </h3>
              <div className="mascot-grid">
                {theme.badges.map((badge) => {
                  const isUnlocked = categoryXP >= badge.xpRequired;
                  return (
                    <div
                      key={`${theme.id}-${badge.xpRequired}`}
                      className={`mascot-card ${isUnlocked ? 'unlocked' : 'locked'}`}
                    >
                      <img src={badge.img} alt={badge.name} loading="lazy" />
                      <h4>{badge.name}</h4>
                      <p>{badge.xpRequired} XP</p>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
