import { useEffect, useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark';

// Matches --bg in styles/tokens.css, so the browser UI follows the toggle.
const THEME_COLOR: Record<Theme, string> = { light: '#f7f7f5', dark: '#0f1113' };

// The theme lives on <html data-theme>. The inline script in index.html sets
// it before first paint (a stored choice, else the system setting), and this
// hook reads it from there, so there is one source of truth and no flash.
const root = () => document.documentElement;

function readTheme(): Theme {
  return root().getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

function subscribe(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(root(), { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

// The prerendered HTML can't know the visitor's theme. React renders the
// hydration pass with this value, then re-renders with the real one.
const serverTheme = (): Theme => 'dark';

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, readTheme, serverTheme);

  useEffect(() => {
    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((meta) => meta.setAttribute('content', THEME_COLOR[theme]));
  }, [theme]);

  // Follow the system setting until the visitor picks a theme.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem('theme')) {
        root().setAttribute('data-theme', e.matches ? 'dark' : 'light');
      }
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const toggleTheme = () => {
    const next: Theme = readTheme() === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', next);
    root().setAttribute('data-theme', next);
  };

  return { theme, toggleTheme };
}
