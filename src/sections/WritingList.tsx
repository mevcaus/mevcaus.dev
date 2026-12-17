import { POST_INDEX } from '../data/postIndex';
import PostRow from '../components/PostRow';
import HiringAsk from '../components/HiringAsk';
import { NAME, pageTitle } from '../data/site';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

function WritingList() {
  useDocumentTitle(pageTitle('Writing'));

  return (
    <section className="section" aria-labelledby="writing-title">
      <h1 className="section-title" id="writing-title">
        Writing
      </h1>
      <p className="page-byline phone-byline">By {NAME}</p>

      {POST_INDEX.map((post) => (
        <PostRow key={post.slug} post={post} heading="h2" />
      ))}

      <HiringAsk />
    </section>
  );
}

export default WritingList;
