import { useEffect } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { POSTS } from '../data/posts';
import type { PostBlock } from '../data/posts';
import { formatDate } from '../utils/date';
import { SITE_NAME, SITE_TITLE } from '../data/site';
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

function renderBlock(block: PostBlock, index: number) {
  if (block.type === 'paragraph') {
    return <p key={index}>{block.content}</p>;
  }

  // The code HTML is highlighted ahead of time from my own posts in
  // data/posts.ts, never from user input, so injecting it is safe.
  return (
    <figure key={index} className="post-code">
      <figcaption>{block.filename || block.language}</figcaption>
      <div dangerouslySetInnerHTML={{ __html: block.content }} />
    </figure>
  );
}

export default WritingPost;
