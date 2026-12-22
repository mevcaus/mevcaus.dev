import { POST_INDEX } from '../data/postIndex';
import PostRow from '../components/PostRow';
import TextLink from '../components/TextLink';

const ALL_WRITING = { label: 'All writing', href: '/writing' };

// The posts on the home page, listed like /writing, then a link to the
// /writing page (the header's Writing link scrolls here on the home page).
// Under each title is the post's `homeLine`, not its description: the Work
// or Projects entry above already tells the story and links to the post,
// so the line says only what the post adds, which a title alone doesn't.
// It reads from the post index, so the post bodies stay out of the home
// page's bundle.
function Writing() {
  return (
    <section className="section" id="writing" aria-labelledby="writing-title">
      <h2 className="section-title" id="writing-title">Writing</h2>
      {POST_INDEX.map((post) => (
        <PostRow key={post.slug} post={post} heading="h3" dek={post.homeLine} />
      ))}
      <p className="section-more">
        <TextLink href={ALL_WRITING.href}>{ALL_WRITING.label}</TextLink>
      </p>
    </section>
  );
}

export default Writing;
