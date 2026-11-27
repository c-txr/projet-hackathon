import { useEffect } from 'react';
import styles from './LandingPage.module.css';

export default function LandingPage({ onNext }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onNext();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <img
          src="/assets/mascotte-reading.gif"
          alt="Mascotte Bébé Globe en train de lire"
          className={styles.logoGif}
        />
        <h1 className={styles.title}>Wiki Learn</h1>
        <p className={styles.subtitle}>Lis. Réponds. Progresse.</p>

        <div
          className={styles.loader}
          role="status"
          aria-live="polite"
          aria-label="Chargement de Wiki Learn"
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </div>
      </div>
    </main>
  );
}
