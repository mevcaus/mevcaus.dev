import { POST_INDEX } from '../data/postIndex';
import PostRow from '../components/PostRow';
import OpenToNote from '../components/OpenToNote';
import { CURRENT_JOB, NAME, pageTitle } from '../data/site';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

// Under the h1, my current job (and what Truckstop does, as in the hero
// and the Truckstop post) and what the posts are, then what I'm
// looking for and where to write (OpenToNote), at every width, like a
// post's aside, plus that I'd relocate (posts say that in their closing
// ask). It has no closing ask: on a laptop the whole list fits one screen,
// so an ask would show the address twice on it, and on a phone the
// header's Contact link is a tap away. On phones the header hides my name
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
          I'm <span className="phone-byline">{NAME}, </span>a {CURRENT_JOB}, which makes
          software for freight carriers and brokers. These posts explain the choices behind
          what I've built there and on my&nbsp;own.
        </p>
        <OpenToNote relocating />
      </div>

      {POST_INDEX.map((post) => (
        <PostRow key={post.slug} post={post} heading="h2" />
      ))}
    </section>
  );
}

export default WritingList;
