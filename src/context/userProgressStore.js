import { createContext, useContext } from 'react';
import { createInitialXP, THEME_IDS } from '../data/themesConfig';

export const STORAGE_KEYS = {
  pseudo: 'wikiLearn_pseudo',
  xp: 'wikiLearn_xp_obj',
};

export const UserProgressContext = createContext(null);

export function readStoredPseudo() {
  try {
    const value = window.localStorage.getItem(STORAGE_KEYS.pseudo);
    return typeof value === 'string' ? value.trim() : '';
  } catch {
    return '';
  }
}

export function writeStoredPseudo(pseudo) {
  try {
    if (pseudo) {
      window.localStorage.setItem(STORAGE_KEYS.pseudo, pseudo);
    } else {
      window.localStorage.removeItem(STORAGE_KEYS.pseudo);
    }
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export function readStoredXP() {
  const baseXP = createInitialXP();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.xp);
    if (!raw) return baseXP;

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return baseXP;
    }

    const sanitized = { ...baseXP };
    for (const key of THEME_IDS) {
      const numericValue = Number(parsed[key]);
      sanitized[key] =
        Number.isFinite(numericValue) && numericValue >= 0 ? numericValue : 0;
    }
    return sanitized;
  } catch {
    return baseXP;
  }
}

export function writeStoredXP(xpMap) {
  try {
    window.localStorage.setItem(STORAGE_KEYS.xp, JSON.stringify(xpMap));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export function clearStoredProgress() {
  try {
    window.localStorage.removeItem(STORAGE_KEYS.pseudo);
    window.localStorage.removeItem(STORAGE_KEYS.xp);
  } catch {
    // Ignore storage errors
  }
}

export function computeTotalXP(xpMap) {
  if (!xpMap || typeof xpMap !== 'object') return 0;
  return THEME_IDS.reduce((sum, id) => {
    const val = Number(xpMap[id]);
    return sum + (Number.isFinite(val) && val > 0 ? val : 0);
  }, 0);
}

export function useUserProgress() {
  const ctx = useContext(UserProgressContext);
  if (!ctx) {
    throw new Error('useUserProgress must be used within a UserProgressProvider');
  }
  return ctx;
}
