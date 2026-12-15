import { Link } from 'react-router-dom';
import type { SiteLink } from '../data/link';

// Paths inside the site ("/writing", not "//host") go through the router,
// so they don't reload the page. Everything else (other sites, #anchors,
// mailto:) is a plain link. Always the 44px tall text-link, since it's used
// for links on their own line.
function LinkTo({ link }: { link: SiteLink }) {
  const inSite = link.href.startsWith('/') && !link.href.startsWith('//');
  return inSite ? (
    <Link className="text-link" to={link.href}>
      {link.label}
    </Link>
  ) : (
    <a className="text-link" href={link.href}>
      {link.label}
    </a>
  );
}

export default LinkTo;
