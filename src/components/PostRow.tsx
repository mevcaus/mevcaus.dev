import { Link } from '../router';
import type { PostMeta } from '../data/postIndex';
import { formatDate, formatMonth } from '../utils/date';

// One post in a log list: the title (a link to the post) and its
// description, with the date moved to the left column on wide screens.
// The heading level depends on the page: h2 on /writing, h3 under the
// home page's Writing heading.
function PostRow({ post, heading: Heading }: { post: PostMeta; heading: 'h2' | 'h3' }) {
  return (
    <article className="log-row">
      <Heading className="log-title">
        <Link className="log-title-link" to={`/writing/${post.slug}`}>
          {post.title}
        </Link>
      </Heading>
      <p className="log-meta">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        {/* A post that changed since, so its title isn't taken as current. */}
        {post.updated && (
          <>
            <br />
            Updated <time dateTime={post.updated}>{formatMonth(post.updated)}</time>
          </>
        )}
      </p>
      <p className="log-text">{post.description}</p>
    </article>
  );
}

export default PostRow;
