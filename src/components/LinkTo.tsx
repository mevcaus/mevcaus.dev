import { Link } from 'react-router-dom';
import type { SiteLink } from '../data/link';

// Paths inside the site go through the router, so they don't reload the
// page. Everything else (other sites, #anchors) is a plain link.
function LinkTo({ link }: { link: SiteLink }) {
  return link.href.startsWith('/') ? (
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
