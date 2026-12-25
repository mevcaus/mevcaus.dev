import { updateId, type UpdateMonth } from '../data/postIndex';
import { NAME } from '../data/site';
import { formatDate, formatMonth } from '../utils/date';
import OpenToNote from './OpenToNote';
import RepoLink from './RepoLink';

interface PostAsideProps {
  date: string;
  updated?: UpdateMonth;
  /** The repo ("owner/name") of the project the post is about, if public. */
  repo: string | null;
  /** Whether the note says where I work (OpenToNote). */
  job: boolean;
}

// A post's date, author, and repo, then what I'm looking for and where to
// write, for someone who arrives from a shared link. Beside the title on
// wide screens, under it on phones (WritingPost.css). The byline is shown
// only on phones, where the header's mark is just its glyph, and on paper,
// which has no header: on the date's line on phones, so the first screen
// stays short, and on a line of its own on paper.
function PostAside({ date, updated, repo, job }: PostAsideProps) {
  return (
    <div className="post-aside">
      <p className="post-meta">
        <time dateTime={date}>{formatDate(date)}</time>
        <span className="phone-byline">
          <span className="byline-comma">, </span>
          <span className="nowrap">by {NAME}</span>
        </span>
        {(updated || repo) && (
          <span className="post-meta-links">
            {updated && (
              <a className="link meta-link post-updated" href={`#${updateId(updated)}`}>
                Updated <time dateTime={updated}>{formatMonth(updated)}</time>
              </a>
            )}
            {repo && <RepoLink repo={repo} />}
          </span>
        )}
      </p>
      <OpenToNote job={job} />
    </div>
  );
}

export default PostAside;
