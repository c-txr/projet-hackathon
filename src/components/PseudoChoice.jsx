import { useState } from 'react';
import { useSound } from '../context/soundStore';
import styles from './PseudoChoice.module.css';

export default function PseudoChoice({ onNext }) {
  const [pseudo, setPseudo] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const { playClick } = useSound();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = pseudo.trim();
    if (trimmed.length >= 3) {
      setErrorMessage('');
      playClick();
      onNext(trimmed);
    } else {
      setErrorMessage("Choisis un pseudo d'au moins 3 caractères.");
    }
  };

  return (
    <main className={styles.page}>
      <section className={styles.card} aria-labelledby="pseudo-heading">
        <div className={styles.mascotWrap}>
          <img
            src="/assets/mascotte.png"
            alt="Mascotte Wiki Learn"
            className={styles.mascotImg}
          />
        </div>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <h1 id="pseudo-heading" className={styles.title}>
            Choisis ton pseudo
          </h1>
          <p className={styles.subtitle}>
            Il sera utilisé pour personnaliser ton profil et suivre ta
            progression XP.
          </p>

          <label htmlFor="pseudo-input" className={styles.label}>
            Ton pseudo d&apos;explorateur
          </label>
          <input
            id="pseudo-input"
            type="text"
            className={styles.input}
            placeholder="Ex. MarieCurie"
            autoComplete="nickname"
            maxLength={24}
            required
            minLength={3}
            value={pseudo}
            aria-invalid={Boolean(errorMessage)}
            aria-describedby={errorMessage ? 'pseudo-error' : undefined}
            onChange={(e) => {
              setPseudo(e.target.value);
              if (errorMessage) setErrorMessage('');
            }}
          />

          {errorMessage && (
            <p id="pseudo-error" className={styles.error} role="alert">
              {errorMessage}
            </p>
          )}

          <button type="submit" className={styles.submitBtn}>
            Commencer l&apos;aventure
          </button>
        </form>
      </section>
    </main>
  );
}
