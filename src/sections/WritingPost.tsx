import { useEffect } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { POSTS } from '../data/posts';
import type { PostBlock } from '../data/posts';
import { formatDate } from '../utils/date';
import { SITE_NAME, SITE_TITLE } from '../data/site';
import RouteLine from '../components/RouteLine';
import './WritingPost.css';

function WritingPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = POSTS.find((p) => p.slug === slug);

  useEffect(() => {
    if (post) {
      document.title = `${post.title} | ${SITE_NAME}`;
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

      <p className="post-footer">
        <Link className="text-link" to="/writing">
          All writing
        </Link>
        <Link className="text-link" to="/#contact">
          Contact
        </Link>
      </p>
    </article>
  );
}

function renderBlock(block: PostBlock, index: number): ReactElement {
  switch (block.type) {
    case 'paragraph':
      return <p key={index}>{withInlineCode(block.content)}</p>;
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

// Text between backticks is code: `findAll` reads as an identifier, not a
// word. Even pieces are prose, odd pieces are code. An unmatched backtick
// leaves the paragraph as plain text rather than turning the rest into code.
function withInlineCode(text: string): ReactNode[] {
  const pieces = text.split('`');
  if (pieces.length % 2 === 0) return withLinks(text, 'p');
  return pieces.flatMap<ReactNode>((piece, i) =>
    i % 2 === 1 ? [<code key={i}>{breakAfterDots(piece)}</code>] : withLinks(piece, `p${i}`)
  );
}

// [label](href) in the prose is a link. Code is split out first, so brackets
// inside an identifier stay code. Site paths ("/writing", not "//host") go
// through the router, like LinkTo. Hrefs can't contain ")" or spaces.
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

function withLinks(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    const [whole, label, href] = match;
    const at = match.index;
    if (at > last) nodes.push(text.slice(last, at));
    const key = `${keyPrefix}-${at}`;
    nodes.push(
      href.startsWith('/') && !href.startsWith('//') ? (
        <Link key={key} to={href}>
          {label}
        </Link>
      ) : (
        <a key={key} href={href}>
          {label}
        </a>
      )
    );
    last = at + whole.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

// Long identifiers like repository.findByPath(path) may wrap after a dot or
// an opening paren, instead of in the middle of a word.
function breakAfterDots(code: string): ReactNode[] {
  return code
    .split(/(?<=[.(])/)
    .flatMap((part, i) => (i === 0 ? [part] : [<wbr key={i} />, part]));
}

export default WritingPost;
