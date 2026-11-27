import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { UserProgressProvider } from '../UserProgressContext';
import { STORAGE_KEYS, useUserProgress } from '../userProgressStore';
import { THEME_IDS } from '../../data/themesConfig';

function ProgressHarness({ onExpose }) {
  const ctx = useUserProgress();
  onExpose(ctx);
  return (
    <div>
      <span data-testid="username">{ctx.userName}</span>
      <span data-testid="total-xp">{ctx.totalXP}</span>
      <span data-testid="histoire-xp">{ctx.userXP.histoire}</span>
    </div>
  );
}

describe('UserProgressContext', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('recovers safely from corrupted localStorage XP JSON and initializes all themes to 0', () => {
    window.localStorage.setItem(STORAGE_KEYS.xp, '{not-valid-json');
    let api;

    render(
      <UserProgressProvider>
        <ProgressHarness onExpose={(ctx) => (api = ctx)} />
      </UserProgressProvider>
    );

    expect(screen.getByTestId('total-xp')).toHaveTextContent('0');
    for (const id of THEME_IDS) {
      expect(api.userXP[id]).toBe(0);
    }
  });

  it('sanitizes invalid or negative stored XP values', () => {
    window.localStorage.setItem(
      STORAGE_KEYS.xp,
      JSON.stringify({ histoire: -100, science: 'abc', culture: 150 })
    );
    let api;

    render(
      <UserProgressProvider>
        <ProgressHarness onExpose={(ctx) => (api = ctx)} />
      </UserProgressProvider>
    );

    expect(api.userXP.histoire).toBe(0);
    expect(api.userXP.science).toBe(0);
    expect(api.userXP.culture).toBe(150);
    expect(screen.getByTestId('total-xp')).toHaveTextContent('150');
  });

  it('trims and persists userName via setUserName', () => {
    let api;

    render(
      <UserProgressProvider>
        <ProgressHarness onExpose={(ctx) => (api = ctx)} />
      </UserProgressProvider>
    );

    act(() => {
      api.setUserName('   Marie Curie   ');
    });

    expect(screen.getByTestId('username')).toHaveTextContent('Marie Curie');
    expect(window.localStorage.getItem(STORAGE_KEYS.pseudo)).toBe(
      'Marie Curie'
    );
  });

  it('adds XP to a category, updates totalXP, and persists to localStorage', () => {
    let api;

    render(
      <UserProgressProvider>
        <ProgressHarness onExpose={(ctx) => (api = ctx)} />
      </UserProgressProvider>
    );

    act(() => {
      api.addXP('histoire', 100);
      api.addXP('science', 50);
    });

    expect(screen.getByTestId('histoire-xp')).toHaveTextContent('100');
    expect(screen.getByTestId('total-xp')).toHaveTextContent('150');

    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEYS.xp));
    expect(stored.histoire).toBe(100);
    expect(stored.science).toBe(50);
  });

  it('clears localStorage keys completely on resetProgress without rewriting empty values', () => {
    let api;

    render(
      <UserProgressProvider>
        <ProgressHarness onExpose={(ctx) => (api = ctx)} />
      </UserProgressProvider>
    );

    act(() => {
      api.setUserName('Galilée');
      api.addXP('science', 200);
    });

    expect(window.localStorage.getItem(STORAGE_KEYS.pseudo)).toBe('Galilée');
    expect(window.localStorage.getItem(STORAGE_KEYS.xp)).not.toBeNull();

    act(() => {
      api.resetProgress();
    });

    expect(screen.getByTestId('username')).toHaveTextContent('');
    expect(screen.getByTestId('total-xp')).toHaveTextContent('0');
    expect(window.localStorage.getItem(STORAGE_KEYS.pseudo)).toBeNull();
    expect(window.localStorage.getItem(STORAGE_KEYS.xp)).toBeNull();
  });
});
