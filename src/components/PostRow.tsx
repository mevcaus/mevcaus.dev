import { Link } from '../router';
import type { PostMeta } from '../data/postIndex';
import { projectById } from '../data/projects';
import { formatDate, formatMonth } from '../utils/date';
import { printedAddress } from '../utils/inSite';

interface PostRowProps {
  post: PostMeta;
  /** h2 on /writing, h3 under the home page's Writing heading. */
  heading: 'h2' | 'h3';
  /** The line under the title. The post's description unless a list
      says otherwise (the home page's list passes its `homeLine`). */
  dek?: string;
}

// One post in a log list: the title (a link to the post) and a line on
// what it covers, with the date moved to the left column on wide screens.
// On touch screens the whole row opens the post (log.css).
function PostRow({ post, heading: Heading, dek = post.description }: PostRowProps) {
  // A project's post names the project first in the date column, beside
  // the title, since its title doesn't.
  const project = post.project && projectById(post.project).name;
  return (
    <article className="log-row post-row">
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
        {project && (
          <>
            <span className="visually-hidden">About </span>
            {project}
            <br />
          </>
        )}
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        {/* A post that changed since, so its title isn't taken as current:
            its own line beside the title, and after the date where the
            label sits under the title (log.css). The comma sits outside
            the update's span, so on its own line the span still starts
            with "u" for ::first-letter, and a screen reader gets the comma
            at every width. */}
        {post.updated && (
          <>
            <span className="log-meta-comma">, </span>
            <span className="log-meta-updated">
              updated <time dateTime={post.updated}>{formatMonth(post.updated)}</time>
            </span>
          </>
        )}
      </p>
      <p className="log-text log-dek">{dek}</p>
    </article>
  );
}

export default PostRow;
