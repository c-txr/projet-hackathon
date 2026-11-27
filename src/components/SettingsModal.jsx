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

        <button
          type="button"
          className={`${styles.toggleBtn} ${isMusicMuted ? styles.muted : styles.active}`}
          aria-pressed={!isMusicMuted}
          onClick={toggleMusic}
        >
          {isMusicMuted ? '🔈 Musique : OFF' : '🔊 Musique : ON'}
        </button>

        <button
          type="button"
          className={`${styles.toggleBtn} ${isSfxMuted ? styles.muted : styles.active}`}
          aria-pressed={!isSfxMuted}
          onClick={toggleSfx}
        >
          {isSfxMuted ? '🔈 Effets Sonores : OFF' : '🔊 Effets Sonores : ON'}
        </button>

        <button
          type="button"
          className={styles.themeBtn}
          aria-pressed={isDark}
          onClick={() => {
            playClick();
            toggleTheme();
          }}
        >
          {isDark ? '🌙 Apparence : Sombre' : '☀️ Apparence : Clair'}
        </button>

        <div className={styles.resetZone}>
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
                Effacer ton pseudo et remettre tout ton XP à zéro{'\u00A0'}?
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
          className={styles.closeBtn}
          onClick={handleClose}
        >
          Fermer
        </button>
      </div>
    </div>
  );
}
