export type Theme = 'light' | 'dark';
/** Agentdeck themes switch with a data attribute so tokens.css can swap every variable at once. */
export function setTheme(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try { localStorage.setItem('agentdeck-theme', theme); } catch { /* storage unavailable */ }
}
export function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem('agentdeck-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch { /* storage unavailable */ }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
