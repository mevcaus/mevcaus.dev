import type { ReactNode } from 'react';
import { Link } from '../router';
import { isInSitePage, printedAddress } from '../utils/inSite';

// A link on its own line or in a row of links: always the 44px tall
// text-link. Pages of this site go through the router, so they don't
// reload; everything else, the resume PDF included, is a plain link.
// `data-address` is what print shows after the words (controls.css).
// `describedBy` names a line under the link that says where it leads, so
// someone tabbing from link to link hears it too.
function TextLink({
  href,
  describedBy,
  children,
}: {
  href: string;
  describedBy?: string;
  children: ReactNode;
}) {
  const address = printedAddress(href) || undefined;
  return isInSitePage(href) ? (
    <Link className="text-link" to={href} data-address={address} aria-describedby={describedBy}>
      {children}
    </Link>
  ) : (
    <a className="text-link" href={href} data-address={address} aria-describedby={describedBy}>
      {children}
    </a>
  );
}

export default TextLink;
