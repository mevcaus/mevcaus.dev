import type { ReactNode } from 'react';
import { Link } from '../router';

// A link on its own line or in a row of links: always the 44px tall
// text-link. Paths inside the site ("/writing", not "//host") go through
// the router, so they don't reload the page. Everything else (other sites,
// #anchors, mailto:) is a plain link.
function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const inSite = href.startsWith('/') && !href.startsWith('//');
  return inSite ? (
    <Link className="text-link" to={href}>
      {children}
    </Link>
  ) : (
    <a className="text-link" href={href}>
      {children}
    </a>
  );
}

export default TextLink;
