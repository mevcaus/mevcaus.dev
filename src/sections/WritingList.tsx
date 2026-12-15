import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { POSTS } from '../data/posts';
import { formatDate } from '../utils/date';
import { SITE_NAME, SITE_TITLE } from '../data/site';

function WritingList() {
  useEffect(() => {
    document.title = `Writing | ${SITE_NAME}`;
    return () => {
      document.title = SITE_TITLE;
    };
  }, []);

  return (
    <section className="section" aria-labelledby="writing-title">
      <h1 className="section-title" id="writing-title">
        Writing
      </h1>

      {POSTS.map((post) => (
        <article key={post.slug} className="log-row">
          <h2 className="log-title">
            <Link className="log-title-link" to={`/writing/${post.slug}`}>
              {post.title}
            </Link>
          </h2>
          <p className="log-meta">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </p>
          <p className="log-text">{post.description}</p>
        </article>
      ))}
    </section>
  );
}

export default WritingList;
