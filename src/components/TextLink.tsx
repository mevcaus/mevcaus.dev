import type { ReactNode } from 'react';
import { Link } from '../router';
import { isInSitePage } from '../utils/inSite';

// A link on its own line or in a row of links: always the 44px tall
// text-link. Pages of this site go through the router, so they don't
// reload; everything else, the resume PDF included, is a plain link.
function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return isInSitePage(href) ? (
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
