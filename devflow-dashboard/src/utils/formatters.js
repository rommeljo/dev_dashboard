// utils/formatters.js

/**
 * Format a number with compact notation (1200 → 1.2K)
 */
export const formatCompact = (value) =>
  new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(value);

/**
 * Format a percentage delta with sign
 */
export const formatDelta = (delta, unit = '') => {
  const sign = delta >= 0 ? '+' : '';
  return `${sign}${delta}${unit}`;
};

/**
 * Returns 'positive' | 'negative' | 'neutral' for styling
 * Pass invertPositive=true for metrics where lower is better (e.g. review time)
 */
export const deltaDirection = (delta, invertPositive = false) => {
  if (delta === 0) return 'neutral';
  const isGood = invertPositive ? delta < 0 : delta > 0;
  return isGood ? 'positive' : 'negative';
};

/**
 * Clamp a value between min and max
 */
export const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

/**
 * Truncate a string to maxLen characters, appending ellipsis if needed
 */
export const truncate = (str, maxLen = 24) =>
  str.length > maxLen ? `${str.slice(0, maxLen - 1)}…` : str;
