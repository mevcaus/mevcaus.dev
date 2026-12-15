import { useEffect } from 'react';
import type { ReactElement } from 'react';
import { Link, Redirect } from '../router';
import { POSTS } from '../data/posts';
import { PROJECTS } from '../data/projects';
import type { PostBlock } from '../data/posts';
import { formatDate } from '../utils/date';
import { githubRepoUrl } from '../data/contact';
import { NAME, SITE_TITLE, pageTitle } from '../data/site';
import RouteLine from '../components/RouteLine';
import InlineText from '../components/InlineText';
import HiringAsk from '../components/HiringAsk';
import RepoLink from '../components/RepoLink';
import './WritingPost.css';

function WritingPost({ slug }: { slug: string }) {
  const post = POSTS.find((p) => p.slug === slug);

  useEffect(() => {
    if (post) {
      document.title = pageTitle(post.title);
    }
    return () => {
      document.title = SITE_TITLE;
    };
  }, [post]);

  if (!post) {
    return <Redirect to="/writing" />;
  }

  const project = PROJECTS.find((p) => p.id === post.project);
  const repo = project && 'repo' in project.source ? project.source.repo : null;

  return (
    <article className="section post">
      <header className="post-header">
        <h1 className="post-title">{post.title}</h1>
        <p className="post-meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {/* The header's mark says mevcaus.dev, so a shared post names its
              author here. Hidden on the log grid (see the CSS). */}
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
      </header>

      <div className="post-body">
        {post.body.map((block, i) => renderBlock(block, i))}
      </div>

      <HiringAsk>
        <p className="post-links">
          {project && repo && (
            <a className="text-link" href={githubRepoUrl(repo)}>
              {project.name} on GitHub
            </a>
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
    case 'route':
      return (
        <div key={index} className="post-route">
          <RouteLine stops={block.stops} label={block.label} showLabel />
        </div>
      );
    case 'code':
      // The code HTML is highlighted at build time from my own snippets in
      // data/snippets, never from user input, so injecting it is safe.
      return (
        <figure key={index} className="post-code">
          <figcaption>{block.filename || block.language}</figcaption>
          <div className="post-code-frame" dangerouslySetInnerHTML={{ __html: block.content }} />
        </figure>
      );
  }
}

export default WritingPost;
