import { useEffect } from 'react';
import { POST_INDEX } from '../data/postIndex';
import PostRow from '../components/PostRow';
import { SITE_NAME, SITE_TITLE } from '../data/site';

function WritingList() {
  useEffect(() => {
    document.title = `Writing | ${SITE_NAME}`;
    return () => {
      document.title = SITE_TITLE;
    };
  }, []);

  return (
    <section className="section" aria-labelledby="writing-title">
      <h1 className="section-title" id="writing-title">
        Writing
      </h1>

      {POST_INDEX.map((post) => (
        <PostRow key={post.slug} post={post} heading="h2" />
      ))}
    </section>
  );
}

export default WritingList;
