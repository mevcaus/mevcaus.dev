import { POST_INDEX } from '../data/postIndex';
import PostRow from '../components/PostRow';
import TextLink from '../components/TextLink';

const ALL_WRITING = { label: 'All writing', href: '/writing' };

// The posts on the home page, listed like /writing, then a link to the
// /writing page (the header's Writing link scrolls here on the home page).
// Title and date only: each post's story is already told in the Work or
// Projects entry above, which links to it, so its description would say it
// a second time. It reads from the post index, so the post bodies stay out
// of the home page's bundle.
function Writing() {
  return (
    <section className="section" id="writing">
      <h2 className="section-title">Writing</h2>
      {POST_INDEX.map((post) => (
        <PostRow key={post.slug} post={post} heading="h3" showDescription={false} />
      ))}
      <p className="section-more">
        <TextLink href={ALL_WRITING.href}>{ALL_WRITING.label}</TextLink>
      </p>
    </section>
  );
}

export default Writing;
