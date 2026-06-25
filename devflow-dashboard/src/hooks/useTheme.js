// hooks/useTheme.js
import { useState, useEffect } from 'react';

/**
 * useTheme
 * Manages dark/light mode preference, persisting to localStorage.
 * Applies a `data-theme` attribute on <body> so CSS custom properties
 * can respond globally without prop-drilling.
 */
const STORAGE_KEY = 'devflow_theme';

export const useTheme = () => {
  const [theme, setTheme] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) return stored;
    } catch (_) { /* localStorage unavailable */ }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (_) { /* noop */ }
  }, [theme]);

  const toggle = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return { theme, toggle, isDark: theme === 'dark' };
};
