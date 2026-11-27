import { useState, useEffect, useRef } from 'react';
import { useSound } from '../context/soundStore';
import { useTheme } from '../context/themeStore';
import styles from './SettingsModal.module.css';

export default function SettingsModal({ isOpen, onClose, onReset }) {
  const { isMusicMuted, isSfxMuted, toggleMusic, toggleSfx, playClick } =
    useSound();
  const { isDark, toggleTheme } = useTheme();

  const [confirmReset, setConfirmReset] = useState(false);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  const handleClose = () => {
    setConfirmReset(false);
    playClick();
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setConfirmReset(false);
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className={styles.overlay}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-modal-title"
      >
        <div className={styles.header}>
          <h2 id="settings-modal-title" className={styles.title}>
            Paramètres
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            className={styles.iconCloseBtn}
            aria-label="Fermer les paramètres"
            onClick={handleClose}
          >
            ✕
          </button>
        </div>

        <div className={styles.section}>
          <h3 className={styles.sectionLabel}>Audio</h3>

          <button
            type="button"
            className={`${styles.settingRow} ${isMusicMuted ? styles.rowMuted : styles.rowActive}`}
            aria-pressed={!isMusicMuted}
            onClick={toggleMusic}
          >
            <span className={styles.rowText}>
              <span aria-hidden="true">{isMusicMuted ? '🔈' : '🔊'}</span>
              <span>Musique d&apos;ambiance</span>
            </span>
            <span className={styles.statusPill}>
              {isMusicMuted ? 'OFF' : 'ON'}
            </span>
          </button>

          <button
            type="button"
            className={`${styles.settingRow} ${isSfxMuted ? styles.rowMuted : styles.rowActive}`}
            aria-pressed={!isSfxMuted}
            onClick={toggleSfx}
          >
            <span className={styles.rowText}>
              <span aria-hidden="true">{isSfxMuted ? '🔕' : '🔔'}</span>
              <span>Effets sonores</span>
            </span>
            <span className={styles.statusPill}>
              {isSfxMuted ? 'OFF' : 'ON'}
            </span>
          </button>
        </div>

        <div className={styles.section}>
          <h3 className={styles.sectionLabel}>Apparence</h3>

          <button
            type="button"
            className={styles.settingRow}
            aria-pressed={isDark}
            onClick={() => {
              playClick();
              toggleTheme();
            }}
          >
            <span className={styles.rowText}>
              <span aria-hidden="true">{isDark ? '🌙' : '☀️'}</span>
              <span>Thème Wikimedia</span>
            </span>
            <span className={styles.themePill}>
              {isDark ? 'Sombre' : 'Clair'}
            </span>
          </button>
        </div>

        <div className={styles.dangerZone}>
          <h3 className={styles.sectionLabel}>Progression</h3>

          {!confirmReset ? (
            <button
              type="button"
              className={styles.resetTrigger}
              onClick={() => {
                playClick();
                setConfirmReset(true);
              }}
            >
              Réinitialiser la partie
            </button>
          ) : (
            <div className={styles.confirmBox} role="alert">
              <p className={styles.confirmText}>
                Supprimer ton pseudo et remettre tout ton XP à zéro ?
              </p>
              <div className={styles.confirmActions}>
                <button
                  type="button"
                  className={styles.cancelResetBtn}
                  onClick={() => {
                    playClick();
                    setConfirmReset(false);
                  }}
                >
                  Annuler
                </button>
                <button
                  type="button"
                  className={styles.confirmResetBtn}
                  onClick={() => {
                    setConfirmReset(false);
                    onReset();
                  }}
                >
                  Confirmer
                </button>
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          className={styles.doneBtn}
          onClick={handleClose}
        >
          Fermer
        </button>
      </div>
    </div>
  );
}
