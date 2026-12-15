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
  // A section of the home page (#work). On the home page the link scrolls
  // there; from other pages it goes to /#work, or to page if there is one.
  section?: string;
  // A page inside the app (/writing): the router opens it without a
  // reload, and it's marked current on that page and the pages under it.
  page?: string;
  // Anything else, like the resume PDF, is a plain link.
  href?: string;
  wideOnly?: boolean;
}

const LINKS: readonly NavLink[] = [
  { label: 'Work', section: '#work' },
  { label: 'Projects', section: '#projects' },
  { label: 'Writing', section: '#writing', page: '/writing' },
  { label: 'Contact', section: '#contact' },
  { label: 'Resume', href: RESUME_URL, wideOnly: true },
];

function NavItem({ link, pathname }: { link: NavLink; pathname: string }) {
  if (link.section && pathname === '/') return <a href={link.section}>{link.label}</a>;
  if (link.page) {
    const current =
      pathname === link.page ? 'page' : pathname.startsWith(`${link.page}/`) ? 'true' : undefined;
    return (
      <Link to={link.page} aria-current={current}>
        {link.label}
      </Link>
    );
  }
  if (link.section) return <Link to={`/${link.section}`}>{link.label}</Link>;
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
