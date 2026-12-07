import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import type { ResolvedTheme } from '../lib/theme';

export type ThemeChoice = 'auto' | 'light' | 'dark';

const STORAGE_KEY = 'bandmap-theme';
const LIGHT_QUERY = '(prefers-color-scheme: light)';

function systemTheme(): ResolvedTheme {
  return window.matchMedia(LIGHT_QUERY).matches ? 'light' : 'dark';
}

function subscribeSystemTheme(notify: () => void) {
  const media = window.matchMedia(LIGHT_QUERY);
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
}

export function useTheme(): {
  choice: ThemeChoice;
  resolved: ResolvedTheme;
  cycle: () => void;
} {
  const [choice, setChoice] = useState<ThemeChoice>(() => {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      return v === 'light' || v === 'dark' ? v : 'auto';
    } catch {
      return 'auto';
    }
  });
  const preferred = useSyncExternalStore(subscribeSystemTheme, systemTheme);
  const resolved = choice === 'auto' ? preferred : choice;

  useEffect(() => {
    document.documentElement.dataset.theme = resolved;
  }, [resolved]);

  const cycle = useCallback(() => {
    setChoice((c) => (c === 'auto' ? 'light' : c === 'light' ? 'dark' : 'auto'));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // The current tab can still apply the selected theme when storage is unavailable.
    }
  }, [choice]);

  return { choice, resolved, cycle };
}
