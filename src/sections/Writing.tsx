import { POST_INDEX } from '../data/postIndex';
import PostRow from '../components/PostRow';

// The posts on the home page, listed like /writing. It reads from the post
// index, so the post bodies stay out of the home page's bundle.
function Writing() {
  return (
    <section className="section" id="writing">
      <h2 className="section-title">Writing</h2>
      {POST_INDEX.map((post) => (
        <PostRow key={post.slug} post={post} heading="h3" />
      ))}
    </section>
  );
}

export default Writing;
