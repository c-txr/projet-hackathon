# Wiki Learn

**Lis. Réponds. Progresse.**  
Une application web d'apprentissage gamifiée, responsive (Mobile, Tablette et Desktop) et inspirée de l'identité éditoriale Wikimedia, qui transforme les articles de Wikipédia en mini-parcours interactifs.

## Le concept

**Wiki Learn** repose sur une boucle pédagogique simple en 3 étapes, déclinée sur plusieurs thématiques (Histoire, Science, Culture) :

1. **Cours (`WikiLesson`)** : lecture d'un extrait encyclopédique chargé en direct depuis l'API REST Wikipédia (avec skeleton UI, cache mémoire, gestion d'erreurs et lien vers l'article complet).
2. **Quiz (`Quiz`)** : QCM dynamique de 5 questions avec feedback pédagogique affiché après chaque réponse, progression manuelle et raccourcis clavier (`1`–`4` et `Entrée`).
3. **Progression & Badges (`Dashboard`)** : gain d'XP par thématique, déblocage de la collection de badges **Bébé Globe** et célébration de fin de quiz.

## Architecture & fonctionnalités clés

- **Layout responsive `AppShell`** :
  - Mobile (`< 768px`) : plein écran fluide + Bottom Bar respectant `env(safe-area-inset-bottom)`.
  - Tablette & Desktop (`>= 768px`) : Sidebar fixe à gauche, colonne centrale de lecture/jeu plafonnée à `800px` et panneau latéral droit de progression (`>= 1200px`).
- **Design System Wikimedia & Dark Mode** : tokens CSS clair/sombre (`[data-theme="dark"]` ardoise/anthracite sans noir pur), isolation totale via **CSS Modules (`*.module.css`)**, accessibilité clavier & ARIA.
- **Routing SPA (`react-router-dom`)** : routes propres (`/`, `/welcome`, `/pseudo`, `/themes`, `/lesson/:themeId`, `/quiz/:themeId`, `/result/:themeId`, `/profile`), gardes de navigation et configuration `vercel.json`.
- **Moteur audio & persistance isolés** : `SoundContext` (gestion muet stricte et déverrouillage autoplay), `UserProgressContext` (`localStorage` sécurisé `try/catch`, catégories dérivées dynamiquement de `src/data/data.json`).

## Stack technique

- **Frontend** : React 19, Vite 7, React Router (`react-router-dom`)
- **Styles** : CSS Modules + Design Tokens Wikimedia (Light / Dark)
- **API** : Wikipedia REST API (`fr.wikipedia.org/api/rest_v1/page/summary/`)
- **Effets** : `canvas-confetti` (respecte `prefers-reduced-motion`)
- **Qualité & Tests** : ESLint 9, Vitest, Testing Library, GitHub Actions CI
- **Déploiement** : Vercel (`vercel.json`)

## Installation et commandes

```bash
git clone https://github.com/c-txr/projet-hackathon.git
cd projet-hackathon
npm install
```

| Commande | Description |
| :--- | :--- |
| `npm run dev` | Lance le serveur de développement Vite |
| `npm run build` | Génère le bundle de production dans `dist/` |
| `npm run preview` | Prévisualise le build de production localement |
| `npm run lint` | Vérifie la qualité du code avec ESLint |
| `npm run test` | Exécute la suite de tests unitaires Vitest |
