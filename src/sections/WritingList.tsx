import { POST_INDEX } from '../data/postIndex';
import PostRow from '../components/PostRow';
import HiringAsk from '../components/HiringAsk';
import OpenToNote from '../components/OpenToNote';
import { CURRENT_JOB, NAME, pageTitle } from '../data/site';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

// Under the h1, my current job at every width, and over 640px what the
// posts are. On phones the header hides my name (SiteHeader.css), so the
// byline names me, and the closing ask is below the first screen, so it
// also says what I'm looking for and where to write, like a post's date
// column (PostAside).
function WritingList() {
  useDocumentTitle(pageTitle('Writing'));

  return (
    <section className="section" aria-labelledby="writing-title">
      <h1 className="section-title" id="writing-title">
        Writing
      </h1>
      <div className="page-byline">
        <p className="phone-byline">
          By {NAME}, {CURRENT_JOB}
        </p>
        <p className="wide-byline">
          I'm a {CURRENT_JOB}. These posts explain the choices behind what
          I've built there and on my own.
        </p>
        <div className="phone-byline">
          <OpenToNote />
        </div>
      </div>

      {POST_INDEX.map((post) => (
        <PostRow key={post.slug} post={post} heading="h2" />
      ))}

      <HiringAsk label="Contact" />
    </section>
  );
}

export default WritingList;
