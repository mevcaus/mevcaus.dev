import { useRef } from 'react';
import { Link, usePathname } from '../router';
import { useHeadroom } from '../hooks/useHeadroom';
import { matchRoute, routePath } from '../routes';
import RouteGlyph from './marks/RouteGlyph';
import ThemeToggle from './ThemeToggle';
import { RESUME_URL } from '../data/contact';
import { NAME } from '../data/site';
import './SiteHeader.css';

// Each link is exactly one kind, so a link with no target, or with two
// kinds of target, is a type error.
type NavLink = {
  label: string;
  // Hidden at 640px and below, where the header has no room for it.
  wideOnly?: boolean;
} & (
  | {
      // A section of the home page (#work). On the home page the link
      // scrolls there; from other pages it goes to /#work, or to page if
      // there is one. A page (/writing) opens without a reload and is marked
      // current on that page and the pages under it.
      section: `#${string}`;
      page?: `/${string}`;
      href?: never;
    }
  | {
      // Anything else, like the resume PDF, is a plain link.
      href: string;
      section?: never;
      page?: never;
    }
);

const LINKS: readonly NavLink[] = [
  { label: 'Work', section: '#work' },
  { label: 'Projects', section: '#projects' },
  { label: 'Writing', section: '#writing', page: '/writing' },
  { label: 'Contact', section: '#contact' },
  { label: 'Resume (PDF)', href: RESUME_URL, wideOnly: true },
];

// `path` is the page shown (routePath), not the raw URL, so /Writing marks
// Writing current and a 404 marks nothing.
function NavItem({ link, path }: { link: NavLink; path: string | null }) {
  if (link.href !== undefined) return <a href={link.href}>{link.label}</a>;
  if (path === '/') return <a href={link.section}>{link.label}</a>;
  if (link.page) {
    const current =
      path === link.page ? 'page' : path?.startsWith(`${link.page}/`) ? 'true' : undefined;
    return (
      <Link to={link.page} aria-current={current}>
        {link.label}
      </Link>
    );
  }
  return <Link to={`/${link.section}`}>{link.label}</Link>;
}

function SiteHeader() {
  const path = routePath(matchRoute(usePathname()));
  const onHome = path === '/';
  const ref = useRef<HTMLElement>(null);
  useHeadroom(ref);

  return (
    <header className="site-header" ref={ref}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="site-header-inner">
        {/* Off the home page the mark shows my name, so a post opened from a
            link says whose it is (the address bar already shows the
            domain). On the home page the hero's name sits right under it,
            so the mark is only the glyph, as on phones, until the hero's
            name scrolls under the sticky header (SiteHeader.css). */}
        {onHome ? (
          <a href="#top" className="site-mark site-mark--home" aria-label={`${NAME}, top of page`}>
            <RouteGlyph />
            <span className="site-mark-text" aria-hidden="true">
              {NAME}
            </span>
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
                <NavItem link={link} path={path} />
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
