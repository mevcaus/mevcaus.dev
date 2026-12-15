import { Link } from 'react-router-dom';
import type { SiteLink } from '../data/link';

// Paths inside the site ("/writing", not "//host") go through the router,
// so they don't reload the page. Everything else (other sites, #anchors,
// mailto:) is a plain link. text-link is the 44px tall version; pass
// className="link" for a link inside a sentence.
function LinkTo({ link, className = 'text-link' }: { link: SiteLink; className?: string }) {
  const inSite = link.href.startsWith('/') && !link.href.startsWith('//');
  return inSite ? (
    <Link className={className} to={link.href}>
      {link.label}
    </Link>
  ) : (
    <a className={className} href={link.href}>
      {link.label}
    </a>
  );
}

export default LinkTo;
