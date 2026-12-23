import { POST_INDEX } from '../data/postIndex';
import PostRow from '../components/PostRow';
import EmailActions from '../components/EmailActions';
import InlineText from '../components/InlineText';
import { OPEN_TO_RELOCATING } from '../data/contact';
import { CURRENT_JOB, DEGREE, NAME, pageTitle } from '../data/site';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

// Under the h1, my current job (and what Truckstop does, as in the hero
// and the Truckstop post), what the posts are, and my degree, then what
// I'm looking for, that I'd relocate, and the hero's email button, the
// page's one way to write. It has no closing ask: at 1440x900 both posts
// fit the first screen under it, so an ask would show the address twice
// there. On phones the header hides my name (SiteHeader.css), so the
// intro names me.
function WritingList() {
  useDocumentTitle(pageTitle('Writing'));

  return (
    <section className="section" aria-labelledby="writing-title">
      <h1 className="section-title" id="writing-title">
        Writing
      </h1>
      <div className="page-byline">
        <p className="page-intro">
          I'm <span className="phone-byline">{NAME}, </span>a {CURRENT_JOB}, which makes
          software for freight carriers and brokers. These posts explain the choices behind
          what I've built there and on my&nbsp;own. {DEGREE}
        </p>
        <p className="page-ask">
          <InlineText text={OPEN_TO_RELOCATING} />
        </p>
        <EmailActions as="p" className="page-ask-actions" />
      </div>

      {POST_INDEX.map((post) => (
        <PostRow key={post.slug} post={post} heading="h2" />
      ))}
    </section>
  );
}

export default WritingList;
