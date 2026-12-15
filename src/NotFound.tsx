import { Link, usePathname } from './router';
import { EMAIL } from './data/contact';
import { pageTitle } from './data/site';
import { useDocumentTitle } from './hooks/useDocumentTitle';
import './NotFound.css';

// Show /café, not /caf%C3%A9. React still escapes it as text.
function readablePath(path: string): string {
  try {
    return decodeURIComponent(path);
  } catch {
    return path;
  }
}

function NotFound() {
  const pathname = readablePath(usePathname());
  useDocumentTitle(pageTitle('Not found'));

  return (
    <section className="section not-found" aria-labelledby="not-found-title">
      <p className="not-found-code">
        404 <code>{pathname}</code>
      </p>
      <h1 className="not-found-title" id="not-found-title">
        Nothing here.
      </h1>
      <p className="not-found-text">
        This page doesn't exist. Maybe it's on a branch I forgot to merge.
      </p>
      <ul className="not-found-links" role="list">
        <li>
          <Link className="text-link" to="/">
            Home
          </Link>
        </li>
        <li>
          <Link className="text-link" to="/writing">
            Writing
          </Link>
        </li>
        <li>
          <a className="text-link" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </li>
      </ul>
    </section>
  );
}

export default NotFound;
