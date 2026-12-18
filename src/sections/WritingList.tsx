import { POST_INDEX } from '../data/postIndex';
import PostRow from '../components/PostRow';
import HiringAsk from '../components/HiringAsk';
import OpenToNote from '../components/OpenToNote';
import { CURRENT_JOB, NAME, pageTitle } from '../data/site';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

// The byline shows only on phones (SiteHeader.css), where the closing ask is
// below the first screen, so it also says what I'm looking for and where to
// write, like a post's date column (PostAside).
function WritingList() {
  useDocumentTitle(pageTitle('Writing'));

  return (
    <section className="section" aria-labelledby="writing-title">
      <h1 className="section-title" id="writing-title">
        Writing
      </h1>
      <div className="page-byline phone-byline">
        <p>
          By {NAME}, {CURRENT_JOB}
        </p>
        <OpenToNote />
      </div>

      {POST_INDEX.map((post) => (
        <PostRow key={post.slug} post={post} heading="h2" />
      ))}

      <HiringAsk />
    </section>
  );
}

export default WritingList;
