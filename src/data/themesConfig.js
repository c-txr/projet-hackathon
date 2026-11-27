import quizData from './data.json';

const DEFAULT_BADGES = [
  {
    xpRequired: 0,
    name: 'Curieux débutant',
    img: '/assets/mascotte.png',
    text: 'Chaque grande découverte commence par un premier pas. Continue ta quête du savoir !',
  },
  {
    xpRequired: 250,
    name: 'Érudit Wiki',
    img: '/assets/mascotte-cheerleader.png',
    text: 'Bravo ! Tu maîtrises ce sujet avec brio.',
  },
];

const THEME_METADATA = {
  histoire: {
    label: 'Histoire',
    cardImage: '/assets/mascotte-reading.gif',
    quizImage: '/assets/tudors-image.png',
    quizImageAlt: 'Portraits de la dynastie Tudor',
    badges: [
      {
        xpRequired: 0,
        name: 'Gueux',
        img: '/assets/mascotte-gueux.png',
        text: "Miséricorde ! Ta besace de savoir est aussi vide que ton estomac. Tu erres dans les limbes de l'ignorance.",
      },
      {
        xpRequired: 50,
        name: 'Palefrenier',
        img: '/assets/mascotte-palefrenier.png',
        text: "Holà, jeune page ! L’écurie du savoir est encore vaste et la paille haute, mais n’abandonne point ta quête.",
      },
      {
        xpRequired: 100,
        name: 'Fou du Roi',
        img: '/assets/mascotte-fou.png',
        text: "Tes pirouettes d’esprit amusent la galerie, mais le chemin vers la sagesse est parsemé d’embûches.",
      },
      {
        xpRequired: 150,
        name: 'Chevalier du savoir',
        img: '/assets/mascotte-chevalier.png',
        text: 'Noble vassal, ton épée est affûtée et ton esprit prompt ! Tu connais les chroniques de tes ancêtres.',
      },
      {
        xpRequired: 200,
        name: 'Sa Majesté',
        img: '/assets/mascotte-princesse.png',
        text: "Par la grâce des cieux, Sa Majesté déploie une érudition sans faille. Une maîtrise digne d'un trône.",
      },
      {
        xpRequired: 250,
        name: 'Le Roi du savoir',
        img: '/assets/mascotte-roi.png',
        text: 'Gloire à vous ! Vous régnez sans partage sur les annales du temps. Aucun secret ne vous résiste.',
      },
    ],
  },
  science: {
    label: 'Science',
    cardImage: '/assets/mascotte-science.gif',
    quizImage: '/assets/science.jpg',
    quizImageAlt: 'Illustration du système solaire',
    badges: [
      {
        xpRequired: 0,
        name: 'Cloué au sol',
        img: '/assets/mascotte-sol.png',
        text: "Tu refuses de regarder le ciel, quel dommage... c’est dans le vide que naissent les plus grandes découvertes.",
      },
      {
        xpRequired: 50,
        name: 'Étoiles plein les yeux',
        img: '/assets/mascotte-etoiles.png',
        text: "Tu contemples l'immensité avec émerveillement, mais tes pieds touchent encore la terre ferme.",
      },
      {
        xpRequired: 100,
        name: 'Contrôleur Aérien',
        img: '/assets/mascotte-tour.png',
        text: "Tu guides les autres depuis la tour, mais il est temps de prendre les commandes. Quitte l'atmosphère !",
      },
      {
        xpRequired: 150,
        name: "Pilote d'Élite",
        img: '/assets/mascotte-pilote.png',
        text: "Tu fends les cieux avec assurance ! La frontière de l'espace demande un ultime effort de propulsion.",
      },
      {
        xpRequired: 200,
        name: 'Astronaute',
        img: '/assets/mascotte-astronaute.png',
        text: "Félicitations, tu as franchi l'orbite ! En apesanteur, tu domines le savoir scientifique.",
      },
      {
        xpRequired: 250,
        name: 'Alien Omniscient',
        img: '/assets/mascotte-alien.png',
        text: "Incroyable ! Ton intelligence dépasse les limites humaines. Tu ne fais qu'un avec le cosmos.",
      },
    ],
  },
  culture: {
    label: 'Culture',
    cardImage: '/assets/mascotte-culture.gif',
    quizImage: '/assets/leonardvinci.png',
    quizImageAlt: 'Portrait et œuvres de Léonard de Vinci',
    badges: [
      {
        xpRequired: 0,
        name: 'Artiste sans inspiration',
        img: '/assets/mascotte-perdu.png',
        text: "Tu es perdu, tu ne sais pas trop quoi faire... C’est dans la pénombre que l’on trouve la lumière.",
      },
      {
        xpRequired: 50,
        name: 'Dessinateur amateur',
        img: '/assets/mascotte-dessinateur.png',
        text: "Tes premiers traits sont posés, mais l'esquisse demande encore du travail. Ne range pas tes crayons !",
      },
      {
        xpRequired: 100,
        name: 'Apprenti guitariste',
        img: '/assets/mascotte-guitariste.png',
        text: 'Quelques accords sonnent juste, mais tes doigts cherchent encore leur rythme. Accorde ta persévérance.',
      },
      {
        xpRequired: 150,
        name: 'Photographe amateur',
        img: '/assets/mascotte-photographe.png',
        text: "Tu as l'œil pour capturer l'instant, mais la mise au point manque encore de précision.",
      },
      {
        xpRequired: 200,
        name: 'Peintre de renom',
        img: '/assets/mascotte-peintre.png',
        text: 'Ta palette est riche et ton coup de pinceau assuré. La marque des grands qui marquent leur époque.',
      },
      {
        xpRequired: 250,
        name: 'Star du cinéma',
        img: '/assets/mascotte-cinema.png',
        text: 'Sous les projecteurs ! Le public est debout pour saluer ton génie. Ton nom brille désormais au firmament.',
      },
    ],
  },
};

const formatLabel = (id) => id.charAt(0).toUpperCase() + id.slice(1);

export const THEME_IDS = Object.keys(quizData);

export const THEMES_LIST = THEME_IDS.map((id) => {
  const raw = quizData[id];
  const meta = THEME_METADATA[id] || {};
  return {
    id,
    title: raw.title,
    wikiTitle: raw.wikiTitle || id,
    label: meta.label || formatLabel(id),
    cardImage: meta.cardImage || '/assets/mascotte.png',
    quizImage: meta.quizImage || '/assets/mascotte.png',
    quizImageAlt: meta.quizImageAlt || raw.title,
    questions: raw.questions || [],
    badges: meta.badges || DEFAULT_BADGES,
  };
});

export const THEMES_BY_ID = Object.fromEntries(
  THEMES_LIST.map((theme) => [theme.id, theme])
);

export function getThemeById(themeId) {
  if (!themeId || typeof themeId !== 'string') return null;
  return THEMES_BY_ID[themeId.toLowerCase()] || null;
}

export function createInitialXP() {
  return THEME_IDS.reduce((acc, id) => {
    acc[id] = 0;
    return acc;
  }, {});
}

export function getResultBadgeForScore(themeId, score) {
  const theme = getThemeById(themeId);
  const badges = theme?.badges?.length ? theme.badges : DEFAULT_BADGES;
  const safeScore = Number.isFinite(score) ? Math.max(0, score) : 0;

  let matched = badges[0];
  for (const badge of badges) {
    if (safeScore >= badge.xpRequired) {
      matched = badge;
    }
  }
  return matched;
}
