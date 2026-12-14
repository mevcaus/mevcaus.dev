import { Link } from 'react-router-dom';
import RouteGlyph from './marks/RouteGlyph';
import ThemeToggle from './ThemeToggle';
import { RESUME_URL } from '../data/contact';
import type { Theme } from '../hooks/useTheme';
import './SiteHeader.css';

interface SiteHeaderProps {
  theme: Theme;
  toggleTheme: () => void;
}

interface NavLink {
  label: string;
  href: string;
  // A page inside the app, so the router handles it without a reload.
  route?: boolean;
  wideOnly?: boolean;
}

const LINKS: readonly NavLink[] = [
  { label: 'Work', href: '#work' },
  { label: 'Projects', href: '#projects' },
  { label: 'Writing', href: '/writing', route: true },
  { label: 'Contact', href: '#contact' },
  { label: 'Resume', href: RESUME_URL, wideOnly: true },
];

function SiteHeader({ theme, toggleTheme }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="site-header-inner">
        <a href="#top" className="site-mark" aria-label="mevcaus.dev, top of page">
          <RouteGlyph />
          <span className="site-mark-text">mevcaus.dev</span>
        </a>

        <nav className="site-nav" aria-label="Main">
          <ul>
            {LINKS.map((link) => (
              <li key={link.label} className={link.wideOnly ? 'site-nav-wide' : undefined}>
                {link.route ? (
                  <Link to={link.href}>{link.label}</Link>
                ) : (
                  <a href={link.href}>{link.label}</a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </div>
    </header>
  );
}

export default SiteHeader;
