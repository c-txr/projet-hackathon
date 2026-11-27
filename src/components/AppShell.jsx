import { THEMES_LIST } from '../data/themesConfig';
import { useUserProgress } from '../context/userProgressStore';
import { useSound } from '../context/soundStore';
import styles from './AppShell.module.css';

export default function AppShell({
  activeSection,
  onNavigateThemes,
  onNavigateProfile,
  onOpenSettings,
  showRightRail = true,
  children,
}) {
  const { userName, userXP, totalXP } = useUserProgress();
  const { playClick } = useSound();

  const isThemesActive =
    activeSection === 'themes' ||
    activeSection === 'lesson' ||
    activeSection === 'quiz' ||
    activeSection === 'result';
  const isProfileActive = activeSection === 'profile';

  const handleThemesClick = () => {
    playClick();
    onNavigateThemes();
  };

  const handleProfileClick = () => {
    playClick();
    onNavigateProfile();
  };

  const handleSettingsClick = () => {
    playClick();
    onOpenSettings();
  };

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar} aria-label="Menu latéral">
        <div className={styles.brand}>
          <img
            src="/assets/mascotte.png"
            alt=""
            aria-hidden="true"
            className={styles.brandLogo}
          />
          <div>
            <span className={styles.brandTitle}>Wiki Learn</span>
            <span className={styles.brandTagline}>Savoir interactif</span>
          </div>
        </div>

        <nav className={styles.nav} aria-label="Navigation principale">
          <button
            type="button"
            className={`${styles.navItem} ${isThemesActive ? styles.navItemActive : ''}`}
            aria-current={isThemesActive ? 'page' : undefined}
            onClick={handleThemesClick}
          >
            <span className={styles.navIcon} aria-hidden="true">
              📚
            </span>
            <span>Thèmes</span>
          </button>

          <button
            type="button"
            className={`${styles.navItem} ${isProfileActive ? styles.navItemActive : ''}`}
            aria-current={isProfileActive ? 'page' : undefined}
            onClick={handleProfileClick}
          >
            <span className={styles.navIcon} aria-hidden="true">
              🏅
            </span>
            <span className={styles.navLabelRow}>
              <span>Profil</span>
              <span className={styles.xpPill}>{totalXP} XP</span>
            </span>
          </button>
        </nav>

        <div className={styles.sidebarFooter}>
          {userName && (
            <div className={styles.userMiniCard}>
              <span className={styles.userAvatar} aria-hidden="true">
                {userName.charAt(0).toUpperCase()}
              </span>
              <div className={styles.userMeta}>
                <span className={styles.userName}>{userName}</span>
                <span className={styles.userXpText}>{totalXP} XP cumulés</span>
              </div>
            </div>
          )}

          <button
            type="button"
            className={styles.settingsTrigger}
            onClick={handleSettingsClick}
          >
            <span aria-hidden="true">⚙️</span>
            <span>Paramètres</span>
          </button>
        </div>
      </aside>

      <div className={styles.workspace}>
        <main className={styles.main}>
          <div className={styles.contentColumn}>{children}</div>
        </main>

        {showRightRail && (
          <aside className={styles.rightRail} aria-label="Progression en direct">
            <div className={styles.railCard}>
              <div className={styles.railHeader}>
                <div>
                  <p className={styles.railEyebrow}>Explorateur</p>
                  <h2 className={styles.railName}>
                    {userName || 'Apprenant'}
                  </h2>
                </div>
                <span className={styles.railTotalBadge}>{totalXP} XP</span>
              </div>

              <div className={styles.railDivider} />

              <h3 className={styles.railSectionTitle}>Progression par thème</h3>
              <ul className={styles.railList}>
                {THEMES_LIST.map((theme) => {
                  const xp = userXP[theme.id] || 0;
                  const maxTier =
                    theme.badges[theme.badges.length - 1]?.xpRequired || 250;
                  const pct = Math.min(100, Math.round((xp / maxTier) * 100));
                  const unlockedCount = theme.badges.filter(
                    (b) => xp >= b.xpRequired
                  ).length;

                  return (
                    <li key={theme.id} className={styles.railThemeItem}>
                      <div className={styles.railThemeTop}>
                        <span className={styles.railThemeName}>
                          {theme.label}
                        </span>
                        <span className={styles.railThemeXp}>
                          {xp} / {maxTier} XP
                        </span>
                      </div>
                      <div
                        className={styles.railTrack}
                        role="progressbar"
                        aria-label={`Progression ${theme.label}`}
                        aria-valuenow={xp}
                        aria-valuemin={0}
                        aria-valuemax={maxTier}
                      >
                        <div
                          className={styles.railFill}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className={styles.railBadgesMeta}>
                        {unlockedCount} / {theme.badges.length} badges débloqués
                      </span>
                    </li>
                  );
                })}
              </ul>

              <button
                type="button"
                className={styles.railProfileLink}
                onClick={handleProfileClick}
              >
                Voir toute la collection →
              </button>
            </div>
          </aside>
        )}
      </div>

      <nav className={styles.bottomBar} aria-label="Navigation mobile">
        <button
          type="button"
          className={`${styles.bottomBtn} ${isThemesActive ? styles.bottomBtnActive : ''}`}
          aria-current={isThemesActive ? 'page' : undefined}
          onClick={handleThemesClick}
        >
          <span className={styles.bottomIcon} aria-hidden="true">
            📚
          </span>
          <span className={styles.bottomLabel}>Thèmes</span>
        </button>

        <button
          type="button"
          className={`${styles.bottomBtn} ${isProfileActive ? styles.bottomBtnActive : ''}`}
          aria-current={isProfileActive ? 'page' : undefined}
          onClick={handleProfileClick}
        >
          <span className={styles.bottomIcon} aria-hidden="true">
            🏅
          </span>
          <span className={styles.bottomLabel}>Profil</span>
        </button>

        <button
          type="button"
          className={styles.bottomBtn}
          aria-label="Ouvrir les paramètres"
          onClick={handleSettingsClick}
        >
          <span className={styles.bottomIcon} aria-hidden="true">
            ⚙️
          </span>
          <span className={styles.bottomLabel}>Paramètres</span>
        </button>
      </nav>
    </div>
  );
}
