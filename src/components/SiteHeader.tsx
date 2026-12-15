import { Link, useLocation } from 'react-router-dom';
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
  // A section of the home page. From other pages it goes to /#section.
  section?: boolean;
  wideOnly?: boolean;
}

const LINKS: readonly NavLink[] = [
  { label: 'Work', href: '#work', section: true },
  { label: 'Projects', href: '#projects', section: true },
  { label: 'Writing', href: '/writing', route: true },
  { label: 'Contact', href: '#contact', section: true },
  { label: 'Resume', href: RESUME_URL, wideOnly: true },
];

function NavItem({ link, pathname }: { link: NavLink; pathname: string }) {
  if (link.route) {
    // The page itself, or a page inside that part of the site.
    const current =
      pathname === link.href ? 'page' : pathname.startsWith(`${link.href}/`) ? 'true' : undefined;
    return (
      <Link to={link.href} aria-current={current}>
        {link.label}
      </Link>
    );
  }
  const onHome = pathname === '/';
  if (link.section && !onHome) return <Link to={`/${link.href}`}>{link.label}</Link>;
  return <a href={link.href}>{link.label}</a>;
}

function SiteHeader({ theme, toggleTheme }: SiteHeaderProps) {
  const { pathname } = useLocation();
  const onHome = pathname === '/';

  return (
    <header className="site-header">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="site-header-inner">
        {onHome ? (
          <a href="#top" className="site-mark" aria-label="mevcaus.dev, top of page">
            <RouteGlyph />
            <span className="site-mark-text">mevcaus.dev</span>
          </a>
        ) : (
          <Link to="/" className="site-mark" aria-label="mevcaus.dev, home">
            <RouteGlyph />
            <span className="site-mark-text">mevcaus.dev</span>
          </Link>
        )}

        <nav className="site-nav" aria-label="Main">
          <ul>
            {LINKS.map((link) => (
              <li key={link.label} className={link.wideOnly ? 'site-nav-wide' : undefined}>
                <NavItem link={link} pathname={pathname} />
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
