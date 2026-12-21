import { POST_INDEX } from '../data/postIndex';
import PostRow from '../components/PostRow';
import HiringAsk from '../components/HiringAsk';
import OpenToNote from '../components/OpenToNote';
import { CURRENT_JOB, NAME, pageTitle } from '../data/site';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

// Under the h1, my current job and what the posts are, then what I'm
// looking for and where to write (OpenToNote), at every width, like a
// post's aside. So the closing ask leaves the role out, as a post's does,
// and the page says it once. On phones the header hides my name
// (SiteHeader.css), so the intro names me.
function WritingList() {
  useDocumentTitle(pageTitle('Writing'));

  return (
    <section className="section" aria-labelledby="writing-title">
      <h1 className="section-title" id="writing-title">
        Writing
      </h1>
      <div className="page-byline">
        <p className="page-intro">
          I'm <span className="phone-byline">{NAME}, </span>a {CURRENT_JOB}. These posts explain the
          choices behind what I've built there and on my&nbsp;own.
        </p>
        <OpenToNote />
      </div>

      {POST_INDEX.map((post) => (
        <PostRow key={post.slug} post={post} heading="h2" />
      ))}

      <HiringAsk label="Contact" roleAbove />
    </section>
  );
}

export default WritingList;
