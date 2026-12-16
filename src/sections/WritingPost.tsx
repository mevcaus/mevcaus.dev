import { useRef, type ReactElement } from 'react';
import { Link, Redirect } from '../router';
import { POSTS } from '../data/posts';
import { PROJECTS } from '../data/projects';
import type { PostBlock, PostUpdate } from '../data/posts';
import { formatDate, formatMonth } from '../utils/date';
import { labelCodeBlock } from '../utils/codeBlock';
import { EMAIL, OPEN_TO, githubRepoUrl, mailto } from '../data/contact';
import { NAME, SITE_TITLE, pageTitle } from '../data/site';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useScrollStops } from '../hooks/useScrollStops';
import { useHashScroll } from '../hooks/useHashScroll';
import Diagram from '../components/marks/Diagram';
import RouteLine from '../components/RouteLine';
import InlineText from '../components/InlineText';
import HiringAsk from '../components/HiringAsk';
import RepoLink from '../components/RepoLink';
import './WritingPost.css';

function WritingPost({ slug }: { slug: string }) {
  const at = POSTS.findIndex((p) => p.slug === slug);
  const post = at === -1 ? undefined : POSTS[at];
  // The next older post, or the newest from the oldest, so a reader who
  // finishes one is pointed at another instead of only the list.
  const next = POSTS.length > 1 ? POSTS[(at + 1) % POSTS.length] : null;

  // Hooks run before the early return; an unknown slug redirects to
  // /writing, which sets its own title.
  useDocumentTitle(post ? pageTitle(post.title) : SITE_TITLE);
  const body = useRef<HTMLDivElement>(null);
  useScrollStops(body, '.post-code pre', slug);
  // A shared link to a spot in the post (its "Updated" line's target) jumps
  // there on open instead of gliding through the whole post.
  useHashScroll();

  if (!post) {
    return <Redirect to="/writing" />;
  }

  const project = PROJECTS.find((p) => p.id === post.project);
  const repo = project && 'repo' in project.source ? project.source.repo : null;
  const update = latestUpdate(post.body);

  return (
    <article className="section post">
      <header className="post-header">
        <h1 className="post-title">{post.title}</h1>
        {/* What the post covers, the same line /writing shows, so a reader
            who arrives from a link knows it too (and on the JavaDropbox
            post, that its design has since changed). */}
        <p className="post-dek">{post.description}</p>
        {/* The date and what goes with it. On wide screens this sits in
            the left column beside the title (see the CSS). */}
        <div className="post-aside">
          <p className="post-meta">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {/* A later update to the post, linked from the top so a reader
                knows the post changed before reaching the end. */}
            {update && (
              <>
                <br />
                <a className="link meta-link post-updated" href={`#${updateId(update)}`}>
                  Updated <time dateTime={update.month}>{formatMonth(update.month)}</time>
                </a>
              </>
            )}
            {/* On phones the header's mark is only its glyph, so a shared
                post names its author here (see the CSS). */}
            <span className="post-byline">
              <br />
              By {NAME}
            </span>
            {/* The code the post quotes, one click from the top. The closing
                links name it again for a reader who got to the end. */}
            {repo && (
              <>
                <br />
                <RepoLink repo={repo} />
              </>
            )}
          </p>
          {/* What I'm looking for and where to write, before the ask at the
              end, for someone who came for the post and may not get that
              far. */}
          <p className="post-open">
            <InlineText text={OPEN_TO} />
            <br />
            {/* "Email" in plain text, so the address doesn't read as a
                second repo link on posts that have one. */}
            Email{' '}
            <a className="link meta-link" href={mailto()}>
              {EMAIL}
            </a>
          </p>
        </div>
      </header>

      <div className="post-body" ref={body}>
        {post.body.map((block, i) => renderBlock(block, i))}
      </div>

      <HiringAsk>
        <p className="post-links">
          {project && repo && (
            <a className="text-link" href={githubRepoUrl(repo)}>
              {project.name} on GitHub
            </a>
          )}
          {next && (
            <Link className="text-link" to={`/writing/${next.slug}`}>
              Read next: {next.title}
            </Link>
          )}
          <Link className="text-link" to="/writing">
            All writing
          </Link>
          <Link className="text-link" to="/#contact">
            Contact
          </Link>
        </p>
      </HiringAsk>
    </article>
  );
}

/** The newest update to a post, if it has one. */
function latestUpdate(body: readonly PostBlock[]): PostUpdate | undefined {
  const updates = body.filter((block): block is PostUpdate => block.type === 'update');
  return updates[updates.length - 1];
}

/** "update-2026-12", unique per update. */
function updateId(update: PostUpdate): string {
  return `update-${update.month}`;
}

function renderBlock(block: PostBlock, index: number): ReactElement {
  switch (block.type) {
    case 'paragraph':
      return (
        <p key={index}>
          <InlineText text={block.content} />
        </p>
      );
    case 'heading':
      return (
        <h2 key={index} className="post-heading">
          {block.content}
        </h2>
      );
    case 'update':
      return (
        <h2 key={index} id={updateId(block)} className="post-heading">
          Update, {formatMonth(block.month, { long: true })}
        </h2>
      );
    case 'route':
      return (
        <div key={index} className="post-route">
          <RouteLine stops={block.stops} label={block.label} />
        </div>
      );
    case 'diagram':
      return (
        <div key={index} className="post-diagram">
          <Diagram spec={block.spec} />
        </div>
      );
    case 'code': {
      // The code HTML is highlighted at build time from my own snippets in
      // data/snippets, never from user input, so injecting it is safe. Its
      // tab stop (kept only while it scrolls, see useScrollStops) takes the
      // caption as its name. A page shows one post, so the block's index is
      // a unique id.
      const captionId = `post-code-${index}`;
      return (
        <figure key={index} className="post-code">
          <figcaption id={captionId}>{block.filename || block.language}</figcaption>
          <div
            className="post-code-frame"
            dangerouslySetInnerHTML={{ __html: labelCodeBlock(block.content, captionId) }}
          />
        </figure>
      );
    }
  }
}

export default WritingPost;
