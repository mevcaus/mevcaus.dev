import { EMAIL, MAILTO, OPEN_TO } from '../data/contact';
import { updateId, type UpdateMonth } from '../data/postIndex';
import { NAME } from '../data/site';
import { formatDate, formatMonth } from '../utils/date';
import InlineText from './InlineText';
import RepoLink from './RepoLink';

interface PostAsideProps {
  date: string;
  updated?: UpdateMonth;
  /** The repo ("owner/name") of the project the post is about, if public. */
  repo: string | null;
}

// A post's date, author, and repo, then what I'm looking for and where to
// write, for someone who arrives from a shared link. Beside the title on
// wide screens, under it on phones (WritingPost.css). The byline is shown
// only on phones, where the header's mark is just its glyph, on the date's
// line so the first screen stays short.
function PostAside({ date, updated, repo }: PostAsideProps) {
  return (
    <div className="post-aside">
      <p className="post-meta">
        <time dateTime={date}>{formatDate(date)}</time>
        <span className="phone-byline">
          , <span className="nowrap">by {NAME}</span>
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
      <p className="post-open">
        <InlineText text={OPEN_TO} />
        <br />
        Email{' '}
        <a className="link meta-link" href={MAILTO}>
          {EMAIL}
        </a>
      </p>
    </div>
  );
}

export default PostAside;
