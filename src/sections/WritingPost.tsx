import { useEffect } from 'react';
import type { ReactElement } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { POSTS } from '../data/posts';
import type { PostBlock } from '../data/posts';
import { formatDate } from '../utils/date';
import { SITE_TITLE, pageTitle } from '../data/site';
import { EMAIL } from '../data/contact';
import RouteLine from '../components/RouteLine';
import InlineText from '../components/InlineText';
import './WritingPost.css';

function WritingPost() {
  const { slug } = useParams<{ slug: string }>();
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
    return <Navigate to="/writing" replace />;
  }

  return (
    <article className="section post">
      <header className="post-header">
        <h1 className="post-title">{post.title}</h1>
        <p className="post-meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </p>
      </header>

      <div className="post-body">
        {post.body.map((block, i) => renderBlock(block, i))}
      </div>

      {/* Every post ends with the ask, since someone who read this far is
          the reader most likely to write. */}
      <footer className="post-footer">
        <p className="post-ask">
          I'm looking for a new grad backend or full-stack role starting early
          2027, anywhere in the US. If you're hiring for one, email me at{' '}
          <a className="link" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          .
        </p>
        <p className="post-links">
          <Link className="text-link" to="/writing">
            All writing
          </Link>
          <Link className="text-link" to="/#contact">
            Contact
          </Link>
        </p>
      </footer>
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
          <RouteLine stops={block.stops} label={block.label} />
        </div>
      );
    case 'code':
      // The code HTML is highlighted ahead of time from my own posts in
      // data/posts.ts, never from user input, so injecting it is safe.
      return (
        <figure key={index} className="post-code">
          <figcaption>{block.filename || block.language}</figcaption>
          <div dangerouslySetInnerHTML={{ __html: block.content }} />
        </figure>
      );
  }
}

export default WritingPost;
