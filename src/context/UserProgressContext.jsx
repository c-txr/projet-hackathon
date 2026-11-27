import { useState, useCallback, useMemo } from 'react';
import { createInitialXP } from '../data/themesConfig';
import {
  UserProgressContext,
  readStoredPseudo,
  writeStoredPseudo,
  readStoredXP,
  writeStoredXP,
  clearStoredProgress,
  computeTotalXP,
} from './userProgressStore';

export function UserProgressProvider({ children }) {
  const [userName, setUserNameState] = useState(readStoredPseudo);
  const [userXP, setUserXPState] = useState(readStoredXP);

  const setUserName = useCallback((rawName) => {
    const trimmed = typeof rawName === 'string' ? rawName.trim() : '';
    setUserNameState(trimmed);
    writeStoredPseudo(trimmed);
  }, []);

  const addXP = useCallback((categoryId, points) => {
    const safePoints = Number.isFinite(points) ? Math.max(0, points) : 0;
    if (!categoryId || safePoints <= 0) return;

    setUserXPState((prev) => {
      const current = Number(prev[categoryId]) || 0;
      const next = {
        ...prev,
        [categoryId]: current + safePoints,
      };
      writeStoredXP(next);
      return next;
    });
  }, []);

  const resetProgress = useCallback(() => {
    clearStoredProgress();
    setUserNameState('');
    setUserXPState(createInitialXP());
  }, []);

  const totalXP = useMemo(() => computeTotalXP(userXP), [userXP]);

  const value = useMemo(
    () => ({
      userName,
      userXP,
      totalXP,
      setUserName,
      addXP,
      resetProgress,
    }),
    [userName, userXP, totalXP, setUserName, addXP, resetProgress]
  );

  return (
    <UserProgressContext.Provider value={value}>
      {children}
    </UserProgressContext.Provider>
  );
}
