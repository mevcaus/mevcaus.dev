import { Link, usePathname } from '../router';
import RouteGlyph from './marks/RouteGlyph';
import ThemeToggle from './ThemeToggle';
import { RESUME_URL } from '../data/contact';
import { NAME } from '../data/site';
import './SiteHeader.css';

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

function SiteHeader() {
  const pathname = usePathname();
  const onHome = pathname === '/';

  return (
    <header className="site-header">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="site-header-inner">
        {/* Off the home page the mark names Mev, so a post opened from a
            link says whose it is (the address bar already shows the
            domain). On the home page the hero's name sits right under it,
            so the mark is only the glyph, as on phones. */}
        {onHome ? (
          <a href="#top" className="site-mark" aria-label={`${NAME}, top of page`}>
            <RouteGlyph />
          </a>
        ) : (
          <Link to="/" className="site-mark" aria-label={`${NAME}, home`}>
            <RouteGlyph />
            <span className="site-mark-text">{NAME}</span>
          </Link>
        )}

        <nav className="site-nav" aria-label="Main">
          <ul role="list">
            {LINKS.map((link) => (
              <li key={link.label} className={link.wideOnly ? 'site-nav-wide' : undefined}>
                <NavItem link={link} pathname={pathname} />
              </li>
            ))}
          </ul>
        </nav>

        <ThemeToggle />
      </div>
    </header>
  );
}

export default SiteHeader;
