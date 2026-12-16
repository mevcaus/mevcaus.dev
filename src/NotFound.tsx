import { Link, usePathname } from './router';
import { safeDecode } from './routes';
import { EMAIL, mailto } from './data/contact';
import { POST_INDEX, postLink } from './data/postIndex';
import { pageTitle } from './data/site';
import { useDocumentTitle } from './hooks/useDocumentTitle';
import { useHydrated } from './hooks/useHydrated';
import './NotFound.css';

// Enough posts to get a lost reader somewhere, not the whole list.
const POSTS_SHOWN = 3;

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
          <a className="text-link" href={mailto()}>
            {EMAIL}
          </a>
        </li>
      </ul>
      {/* The newest posts by name, so a reader who followed a stale link
          (an unknown /writing/ path already goes to /writing) gets to the
          writing in one tap. The index only, not the post bodies. */}
      <h2 className="not-found-label" id="not-found-writing">
        Writing
      </h2>
      <ul className="not-found-posts" role="list" aria-labelledby="not-found-writing">
        {POST_INDEX.slice(0, POSTS_SHOWN).map(({ slug }) => {
          const { href, title } = postLink(slug);
          return (
            <li key={slug}>
              <Link className="text-link" to={href}>
                {title}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default NotFound;
