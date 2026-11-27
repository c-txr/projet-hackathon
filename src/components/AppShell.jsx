import { useUserProgress } from '../context/userProgressStore';
import { useSound } from '../context/soundStore';
import styles from './AppShell.module.css';

export default function AppShell({
  activeSection,
  onNavigateThemes,
  onNavigateProfile,
  onOpenSettings,
  children,
}) {
  const { totalXP } = useUserProgress();
  const { playClick } = useSound();

  const isThemesActive =
    activeSection === 'themes' ||
    activeSection === 'lesson' ||
    activeSection === 'quiz' ||
    activeSection === 'result';
  const isProfileActive = activeSection === 'profile';
  const isWideView = activeSection === 'themes' || activeSection === 'profile';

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
      <header className={styles.topHeader}>
        <div className={styles.headerInner}>
          <button
            type="button"
            className={styles.brandBtn}
            onClick={handleThemesClick}
            aria-label="Wiki Learn — Retour aux thèmes"
          >
            <img
              src="/assets/mascotte.png"
              alt=""
              aria-hidden="true"
              className={styles.brandIcon}
            />
            <span className={styles.brandName}>WIKI LEARN</span>
          </button>

          <nav className={styles.desktopNav} aria-label="Navigation principale">
            <button
              type="button"
              className={`${styles.navLink} ${isThemesActive ? styles.navLinkActive : ''}`}
              aria-current={isThemesActive ? 'page' : undefined}
              onClick={handleThemesClick}
            >
              Thèmes
            </button>

            <button
              type="button"
              className={`${styles.profilePill} ${isProfileActive ? styles.profilePillActive : ''}`}
              aria-current={isProfileActive ? 'page' : undefined}
              onClick={handleProfileClick}
            >
              <img
                src="/assets/mascotte.png"
                alt=""
                aria-hidden="true"
                className={styles.pillAvatar}
              />
              <span>Profil</span>
              <span className={styles.xpSep} aria-hidden="true">
                ·
              </span>
              <span className={styles.xpValue}>{totalXP} XP</span>
            </button>

            <button
              type="button"
              className={styles.settingsPill}
              aria-label="Ouvrir les paramètres"
              onClick={handleSettingsClick}
            >
              ⚙️
            </button>
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        <div
          className={`${styles.content} ${isWideView ? styles.contentWide : styles.contentNarrow}`}
        >
          {children}
        </div>
      </main>

      <nav className={styles.mobileBar} aria-label="Navigation mobile">
        <button
          type="button"
          className={styles.mobileSettingsBtn}
          aria-label="Ouvrir les paramètres"
          onClick={handleSettingsClick}
        >
          ⚙️
        </button>

        <button
          type="button"
          className={`${styles.mobileThemesBtn} ${isThemesActive ? styles.mobileThemesActive : ''}`}
          aria-current={isThemesActive ? 'page' : undefined}
          onClick={handleThemesClick}
        >
          Thèmes
        </button>

        <button
          type="button"
          className={`${styles.mobileProfileBtn} ${isProfileActive ? styles.mobileProfileActive : ''}`}
          aria-current={isProfileActive ? 'page' : undefined}
          onClick={handleProfileClick}
        >
          <img
            src="/assets/mascotte.png"
            alt=""
            aria-hidden="true"
            className={styles.pillAvatar}
          />
          <span>Profil</span>
        </button>
      </nav>
    </div>
  );
}
