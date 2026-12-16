import { Link, usePathname } from './router';
import { safeDecode } from './routes';
import { EMAIL, mailto } from './data/contact';
import { pageTitle } from './data/site';
import { useDocumentTitle } from './hooks/useDocumentTitle';
import { useHydrated } from './hooks/useHydrated';
import './NotFound.css';

function NotFound() {
  // Show /café, not /caf%C3%A9. React still escapes it as text.
  const pathname = safeDecode(usePathname());
  // 404.html is one file for every unknown path, so its HTML leaves the
  // path out (without JS it would always read /404). It shows once React
  // takes over.
  const hydrated = useHydrated();
  useDocumentTitle(pageTitle('Not found'));

  return (
    <section className="section not-found" aria-labelledby="not-found-title">
      <p className="not-found-code">
        404
        {hydrated && (
          <>
            {' '}
            <code>{pathname}</code>
          </>
        )}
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
          <a className="text-link" href={mailto()}>
            {EMAIL}
          </a>
        </li>
      </ul>
    </section>
  );
}

export default NotFound;
