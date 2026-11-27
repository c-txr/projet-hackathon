import { createContext, useContext } from 'react';

export const AUDIO_ASSETS = {
  startup: '/assets/startup.mp3',
  bgm: '/assets/bgm.mp3',
  click: '/assets/clic.mp3',
  success: '/assets/succes.mp3',
  error: '/assets/erreur.mp3',
  win: '/assets/win31.mp3',
};

export const AUDIO_VOLUMES = {
  startup: 0.3,
  bgm: 0.1,
  click: 0.5,
  success: 0.3,
  error: 0.3,
  win: 0.3,
};

const SFX_KEYS = ['startup', 'click', 'success', 'error', 'win'];

export const SoundContext = createContext(null);

export function createAudioEngine() {
  let bank = null;
  let isMusicMuted = false;
  let isSfxMuted = false;
  let wantsMusic = false;
  let unlockCleanup = null;

  const ensureBank = () => {
    if (bank || typeof Audio === 'undefined') {
      return bank;
    }

    const created = {};
    for (const [key, src] of Object.entries(AUDIO_ASSETS)) {
      const audio = new Audio(src);
      audio.volume = AUDIO_VOLUMES[key];
      if (key === 'bgm') {
        audio.loop = true;
        audio.muted = isMusicMuted;
      } else {
        audio.muted = isSfxMuted;
      }
      created[key] = audio;
    }

    bank = created;
    return bank;
  };

  const disarmAutoplayUnlock = () => {
    if (unlockCleanup) {
      unlockCleanup();
      unlockCleanup = null;
    }
  };

  const attemptPlayBgm = () => {
    if (isMusicMuted || !wantsMusic) return;
    const currentBank = ensureBank();
    const bgm = currentBank?.bgm;
    if (!bgm) return;

    bgm.loop = true;
    bgm.volume = AUDIO_VOLUMES.bgm;
    bgm.muted = false;

    if (!bgm.paused) return;

    const playPromise = bgm.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        if (
          unlockCleanup ||
          isMusicMuted ||
          !wantsMusic ||
          typeof window === 'undefined'
        ) {
          return;
        }

        const handleFirstGesture = () => {
          disarmAutoplayUnlock();
          if (isMusicMuted || !wantsMusic) return;
          bgm.loop = true;
          bgm.volume = AUDIO_VOLUMES.bgm;
          bgm.muted = false;
          const retry = bgm.play();
          if (retry && typeof retry.catch === 'function') {
            retry.catch(() => {});
          }
        };

        window.addEventListener('pointerdown', handleFirstGesture, {
          once: true,
          passive: true,
        });
        window.addEventListener('keydown', handleFirstGesture, {
          once: true,
          passive: true,
        });

        unlockCleanup = () => {
          window.removeEventListener('pointerdown', handleFirstGesture);
          window.removeEventListener('keydown', handleFirstGesture);
        };
      });
    }
  };

  const playSfx = (key) => {
    if (isSfxMuted) return;
    const currentBank = ensureBank();
    const clip = currentBank?.[key];
    if (!clip) return;

    clip.muted = false;
    clip.volume = AUDIO_VOLUMES[key];
    clip.currentTime = 0;

    const playPromise = clip.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  };

  const startExperience = () => {
    playSfx('startup');
    wantsMusic = true;
    attemptPlayBgm();
  };

  const ensureBackgroundMusic = () => {
    wantsMusic = true;
    attemptPlayBgm();
  };

  const stopBackgroundMusic = () => {
    wantsMusic = false;
    disarmAutoplayUnlock();
    const bgm = bank?.bgm;
    if (bgm) {
      bgm.pause();
      bgm.currentTime = 0;
    }
  };

  const setMusicMuted = (muted) => {
    isMusicMuted = muted;
    const currentBank = ensureBank();
    const bgm = currentBank?.bgm;
    if (!bgm) return;

    if (muted) {
      disarmAutoplayUnlock();
      bgm.muted = true;
      bgm.pause();
    } else {
      bgm.muted = false;
      wantsMusic = true;
      attemptPlayBgm();
    }
  };

  const setSfxMuted = (muted) => {
    isSfxMuted = muted;
    if (!bank) return;

    for (const key of SFX_KEYS) {
      const clip = bank[key];
      if (clip) {
        clip.muted = muted;
        if (muted) {
          clip.pause();
          clip.currentTime = 0;
        }
      }
    }
  };

  const dispose = () => {
    disarmAutoplayUnlock();
    if (bank?.bgm) {
      bank.bgm.pause();
    }
  };

  return {
    playSfx,
    startExperience,
    ensureBackgroundMusic,
    stopBackgroundMusic,
    setMusicMuted,
    setSfxMuted,
    dispose,
  };
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) {
    throw new Error('useSound must be used within a SoundProvider');
  }
  return ctx;
}
