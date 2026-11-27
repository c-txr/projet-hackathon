import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import { SoundContext, createAudioEngine } from './soundStore';

export function SoundProvider({ children }) {
  const [isMusicMuted, setIsMusicMuted] = useState(false);
  const [isSfxMuted, setIsSfxMuted] = useState(false);
  const engineRef = useRef(null);

  const getEngine = useCallback(() => {
    if (!engineRef.current) {
      engineRef.current = createAudioEngine();
    }
    return engineRef.current;
  }, []);

  const playClick = useCallback(() => getEngine().playSfx('click'), [getEngine]);
  const playSuccess = useCallback(
    () => getEngine().playSfx('success'),
    [getEngine]
  );
  const playError = useCallback(() => getEngine().playSfx('error'), [getEngine]);
  const playWin = useCallback(() => getEngine().playSfx('win'), [getEngine]);

  const startExperience = useCallback(
    () => getEngine().startExperience(),
    [getEngine]
  );

  const ensureBackgroundMusic = useCallback(
    () => getEngine().ensureBackgroundMusic(),
    [getEngine]
  );

  const stopBackgroundMusic = useCallback(
    () => getEngine().stopBackgroundMusic(),
    [getEngine]
  );

  const toggleMusic = useCallback(() => {
    setIsMusicMuted((prev) => {
      const next = !prev;
      getEngine().setMusicMuted(next);
      return next;
    });
  }, [getEngine]);

  const toggleSfx = useCallback(() => {
    setIsSfxMuted((prev) => {
      const next = !prev;
      getEngine().setSfxMuted(next);
      return next;
    });
  }, [getEngine]);

  useEffect(() => {
    return () => {
      engineRef.current?.dispose();
    };
  }, []);

  const value = useMemo(
    () => ({
      isMusicMuted,
      isSfxMuted,
      startExperience,
      ensureBackgroundMusic,
      stopBackgroundMusic,
      toggleMusic,
      toggleSfx,
      playClick,
      playSuccess,
      playError,
      playWin,
    }),
    [
      isMusicMuted,
      isSfxMuted,
      startExperience,
      ensureBackgroundMusic,
      stopBackgroundMusic,
      toggleMusic,
      toggleSfx,
      playClick,
      playSuccess,
      playError,
      playWin,
    ]
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
}
