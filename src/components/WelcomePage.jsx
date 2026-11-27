import styles from './WelcomePage.module.css';

export default function WelcomePage({ onNext }) {
  return (
    <main className={styles.page}>
      <section className={styles.stage} aria-labelledby="welcome-heading">
        <div className={styles.speechBubble}>
          <h1 id="welcome-heading" className={styles.bubbleText}>
            Apprends &amp; progresse
            <br />
            en t&apos;amusant sur
            <br />
            Wiki Learn !
          </h1>
        </div>

        <div className={styles.characterArea}>
          <img
            src="/assets/mascotte-accueil.gif"
            alt="Mascotte Bébé Globe accueillante"
            className={styles.mascotImg}
          />
        </div>

        <p className={styles.tagline}>
          Prêt à enrichir ta culture générale{'\u00A0'}?
        </p>

        <button type="button" className={styles.ctaButton} onClick={onNext}>
          Continuer !
        </button>
      </section>
    </main>
  );
}
