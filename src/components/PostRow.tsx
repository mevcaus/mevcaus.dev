import { Link } from '../router';
import type { PostMeta } from '../data/postIndex';
import { formatDate, formatMonth } from '../utils/date';
import { printedAddress } from '../utils/inSite';

interface PostRowProps {
  post: PostMeta;
  /** h2 on /writing, h3 under the home page's Writing heading. */
  heading: 'h2' | 'h3';
  /** Whether the post's description shows under its title. */
  showDescription?: boolean;
}

// One post in a log list: the title (a link to the post) and its
// description, with the date moved to the left column on wide screens.
// Without the description it's a brief row, set closer to the row before it.
// On touch screens the whole row opens the post (log.css).
function PostRow({ post, heading: Heading, showDescription = true }: PostRowProps) {
  return (
    <article className={showDescription ? 'log-row post-row' : 'log-row log-row-brief post-row'}>
      <Heading className="log-title">
        <Link
          className="log-title-link"
          to={`/writing/${post.slug}`}
          data-address={printedAddress(`/writing/${post.slug}`)}
        >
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
      {showDescription && <p className="log-text log-dek">{post.description}</p>}
    </article>
  );
}

export default PostRow;
