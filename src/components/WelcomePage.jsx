import styles from './WelcomePage.module.css';

export default function WelcomePage({ onNext }) {
  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-labelledby="welcome-heading">
        <div className={styles.copyColumn}>
          <span className={styles.eyebrow}>Wikipédia × Apprentissage ludique</span>
          <h1 id="welcome-heading" className={styles.headline}>
            Apprends &amp; progresse en t&apos;amusant sur Wiki Learn
          </h1>
          <p className={styles.lead}>
            Explore des articles essentiels issus de Wikipédia, teste tes
            connaissances avec des quiz rapides et débloque toute la collection
            de badges Bébé Globe.
          </p>

          <ul className={styles.highlights}>
            <li>
              <span className={styles.highlightBadge} aria-hidden="true">
                1
              </span>
              <span>Lis un résumé éditorial tiré de Wikipédia</span>
            </li>
            <li>
              <span className={styles.highlightBadge} aria-hidden="true">
                2
              </span>
              <span>Réponds aux 5 questions interactives</span>
            </li>
            <li>
              <span className={styles.highlightBadge} aria-hidden="true">
                3
              </span>
              <span>Cumule de l&apos;XP et collectionne les badges</span>
            </li>
          </ul>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.ctaButton}
              onClick={onNext}
            >
              Continuer
            </button>
          </div>
        </div>

        <div className={styles.visualColumn}>
          <div className={styles.speechBubble} aria-hidden="true">
            Prêt à enrichir ta culture générale ?
          </div>
          <div className={styles.mascotStage}>
            <img
              src="/assets/mascotte-accueil.gif"
              alt="Mascotte Bébé Globe accueillante"
              className={styles.mascotImg}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
