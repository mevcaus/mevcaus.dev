import { useHydrated } from '../hooks/useHydrated';
import { useTheme } from '../hooks/useTheme';
import './ThemeToggle.css';

// The theme is read here, not passed down, so only this button re-renders
// when it changes (including once right after hydration).
function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  // The prerendered page can't know the theme, so the tooltip waits for
  // hydration. The name doesn't: it's the hidden text below, which the CSS
  // shows or hides with the icons, so it's right from first paint.
  const hydrated = useHydrated();
  const label = `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`;

  return (
    <button
      type="button"
      className="theme-toggle js-only"
      onClick={toggleTheme}
      title={hydrated ? label : undefined}
    >
      {/* The space shows only with no CSS, when both names do. */}
      <span className="visually-hidden theme-toggle-sun">Switch to light mode</span>{' '}
      <span className="visually-hidden theme-toggle-moon">Switch to dark mode</span>
      <svg
        aria-hidden="true"
        className="theme-toggle-icon theme-toggle-sun"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="5" />
        <line x1="12" y1="1" x2="12" y2="3" />
        <line x1="12" y1="21" x2="12" y2="23" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="1" y1="12" x2="3" y2="12" />
        <line x1="21" y1="12" x2="23" y2="12" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
      </svg>
      <svg
        aria-hidden="true"
        className="theme-toggle-icon theme-toggle-moon"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    </button>
  );
}

export default ThemeToggle;
