import { usePathname } from './router';
import { safeDecode } from './routes';
import { MAILTO } from './data/contact';
import { POST_INDEX, postLink } from './data/postIndex';
import { NAME, pageTitle } from './data/site';
import { useDocumentTitle } from './hooks/useDocumentTitle';
import { useHydrated } from './hooks/useHydrated';
import { useNoIndex } from './hooks/useNoIndex';
import HiringAsk from './components/HiringAsk';
import TextLink from './components/TextLink';
import './NotFound.css';

// Enough posts to get a lost reader somewhere, not the whole list.
const POSTS_SHOWN = 3;

function NotFound() {
  const rawPath = usePathname();
  // Show /café, not /caf%C3%A9. React still escapes it as text.
  const pathname = safeDecode(rawPath);
  // 404.html is one file for every unknown path, so its HTML leaves the
  // path out (without JS it would always read /404). It shows once React
  // takes over.
  const hydrated = useHydrated();
  useDocumentTitle(pageTitle('Not found'));
  useNoIndex();
  // The email names the broken path, so reporting it takes one tap. The
  // path stays encoded, so it's the exact link to fix (and can't carry a
  // line break). The prerendered HTML can't know it, so it leaves it out.
  const subject = `Broken link on mevcaus.dev${hydrated ? `: ${rawPath}` : ''}`;
  const reportHref = `${MAILTO}?subject=${encodeURIComponent(subject)}`;

  return (
    <section className="section not-found" aria-labelledby="not-found-title">
      {/* On the log grid, like a post: the status and path in the left
          column beside the heading, where a post's date sits. */}
      <div className="log-row">
        <h1 className="not-found-title" id="not-found-title">
          Nothing here.
        </h1>
        <p className="log-meta not-found-code">
          404
          {hydrated && (
            <>
              {' '}
              <code>{pathname}</code>
            </>
          )}
        </p>
        <p className="not-found-text">
          This page doesn't exist. If a link brought you here, email me and I'll fix it.
        </p>
        {/* The home link carries my name: on phones the header's mark is
            only its glyph, so it's the one place a lost reader learns whose
            site this is. */}
        <ul className="not-found-links" role="list">
          <li>
            <TextLink href="/">{NAME}'s home page</TextLink>
          </li>
          <li>
            <TextLink href={reportHref}>Report the broken link</TextLink>
          </li>
        </ul>
      </div>
      {/* The newest posts by name, so a reader who followed a stale link
          or mistyped a post's address gets to the writing in one tap. The
          index only, not the post bodies. Labeled in the left column, like
          the log's other labels. */}
      <div className="log-row">
        <h2 className="log-meta not-found-label" id="not-found-writing">
          Writing
        </h2>
        <ul className="not-found-posts" role="list" aria-labelledby="not-found-writing">
          {POST_INDEX.slice(0, POSTS_SHOWN).map(({ slug }) => {
            const { href, title } = postLink(slug);
            return (
              <li key={slug}>
                <TextLink href={href}>{title}</TextLink>
              </li>
            );
          })}
        </ul>
      </div>
      {/* What I'm looking for: a recruiter who followed a stale link
          learns the role without going home first. The address
          shows only here, so the report link above can't be mistaken for
          the way to get in touch. Its label sits in the left column like
          Writing's. The footer carries the hairline so it spans the row,
          and the ask inside drops its own (`rule={false}`). */}
      <footer className="hiring-ask hiring-ask-row">
        <p className="log-meta hiring-ask-label">Contact</p>
        <HiringAsk rule={false} />
      </footer>
    </section>
  );
}

export default NotFound;
