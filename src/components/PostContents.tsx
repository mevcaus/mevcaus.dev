import { postSections, type PostBlock } from '../data/posts';
import type { UpdateMonth } from '../data/postIndex';
import TextLink from './TextLink';

/** A post with fewer sections fits a few screens, so its headings are
    easy to find by scrolling. */
const MIN_SECTIONS = 3;

/** The list's label, which names it as a landmark. */
const TITLE_ID = 'post-contents-title';

interface PostContentsProps {
  blocks: readonly PostBlock[];
  updated?: UpdateMonth;
}

// A long post's sections, in order, as links down to them, so a reader
// sees from the top what's further down (in the JavaDropbox post, what I
// don't love about it and the update) and can jump there. Wide screens
// only for now (WritingPost.css): on phones the list would push the first
// paragraph off the first screen.
function PostContents({ blocks, updated }: PostContentsProps) {
  const sections = postSections(blocks, updated);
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
