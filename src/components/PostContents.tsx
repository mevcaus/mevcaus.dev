import { postSections, type PostBlock } from '../data/posts';
import TextLink from './TextLink';

/** A post with fewer sections fits a few screens, so its headings are
    easy to find by scrolling. */
const MIN_SECTIONS = 3;

/** The list's label, which names it as a landmark. */
const TITLE_ID = 'post-contents-title';

interface PostContentsProps {
  blocks: readonly PostBlock[];
}

// A long post's sections, in order, as links down to them, so a reader
// sees from the top what's further down (in the JavaDropbox post, what I
// don't love about it) and can jump there. Not the update: the date
// column's "Updated" link, just above, already goes there.
function PostContents({ blocks }: PostContentsProps) {
  const sections = postSections(blocks, undefined);
  if (sections.length < MIN_SECTIONS) return null;

  return (
    <nav className="post-contents" aria-labelledby={TITLE_ID}>
      <p className="post-contents-title" id={TITLE_ID}>
        On this page
      </p>
      <ul role="list">
        {sections.map((section) => (
          <li key={section.id}>
            <TextLink href={`#${section.id}`}>{section.title}</TextLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default PostContents;
