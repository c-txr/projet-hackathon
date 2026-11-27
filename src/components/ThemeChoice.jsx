import { THEMES_LIST } from '../data/themesConfig';
import { useSound } from '../context/soundStore';
import './ThemeChoice.css';

export default function ThemeChoice({ pseudo, onSelect, onOpenProfile }) {
  const { playClick } = useSound();

  return (
    <div className="screen-content">
      <button type="button" className="profile-btn" onClick={onOpenProfile}>
        <img
          src="/assets/mascotte.png"
          alt="Mascotte Profil"
          className="profile-icon"
        />
        Profil
      </button>
      <h1 className="selection-title">
        {pseudo}, par quoi souhaites-tu commencer?
      </h1>

      <div className="categories-list">
        {THEMES_LIST.map((theme) => (
          <div
            key={theme.id}
            className="category-item"
            onClick={() => {
              playClick();
              onSelect(theme.id);
            }}
          >
            <img
              src={theme.cardImage}
              alt={theme.label}
              className="category-img"
            />
            <p className="category-name">{theme.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
