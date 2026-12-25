import { useState, type ReactElement } from 'react';
import type { PostBlock } from '../data/posts';
import { updateId, updateTitle, type UpdateMonth } from '../data/postIndex';
import { formatMonth } from '../utils/date';
import { labelCodeBlock } from '../utils/codeBlock';
import { sectionId } from '../utils/sectionId';
import Diagram from './marks/Diagram';
import RouteLine from './RouteLine';
import InlineText from './InlineText';

interface PostBlocksProps {
  blocks: readonly PostBlock[];
  /** The post's date (YYYY-MM-DD). */
  date: string;
  /** The post's update month, which titles its update block. */
  updated?: UpdateMonth;
}

/** The month the code above an update is from, a link down to the update,
    and what to do when a reader follows it. */
interface AsOf {
  /** What the caption's link draws, "as of July 2026"; its name adds where it goes. */
  words: string;
  href: string;
  follow: (caption: string) => void;
}

/** What one block needs besides itself. */
interface BlockContext {
  updated: UpdateMonth | undefined;
  /** A code block's caption id ('' for other blocks). */
  caption: string;
  /** Set only for code above the update. */
  asOf: AsOf | null;
}

/** A code block's caption id, which names its tab stop. Numbered among the
    code blocks (post-code-1 is the first), so a shared link to one stays
    put when prose around it changes. A page shows one post, so it's unique. */
function captionId(n: number): string {
  return `post-code-${n}`;
}

/** A post's body, block by block. */
function PostBlocks({ blocks, date, updated }: PostBlocksProps) {
  // Once a post has an update, the code above it may no longer match the
  // repo, so those captions say which month the code is from and link to
  // the update. The link is one box, so a narrow caption wraps before it.
  // After the update, the post's last section, a link leads back up to the
  // caption the reader came down from (the first, until one is followed).
  const [cameFrom, setCameFrom] = useState<string | null>(null);
  const updateAt = blocks.findIndex((block) => block.type === 'update');
  const firstCode = blocks.findIndex((block) => block.type === 'code');
  const month = formatMonth(date.slice(0, 7), { long: true });
  const asOf: AsOf | null = updated ? { words: `as of ${month}`, href: `#${updateId(updated)}`, follow: setCameFrom } : null;
  const hasBack = asOf && firstCode >= 0 && firstCode < updateAt;
  let codeCount = 0;
  return (
    <>
      {blocks.map((block, i) =>
        renderBlock(block, i, {
          updated,
          caption: block.type === 'code' ? captionId(++codeCount) : '',
          asOf: updateAt > i ? asOf : null,
        }),
      )}
      {hasBack && (
        <p className="post-back">
          <a className="link meta-link post-back-link" href={`#${cameFrom ?? captionId(1)}`}>
            Back to the {month} code
          </a>
        </p>
      )}
    </>
  );
}

/** A section heading whose words link to the section itself, so a reader
    can copy a link to one part of a post ("The join we didn't ship") from
    the heading, the way most technical writing allows. At rest it looks
    like any heading; a pointer or a keyboard shows the "#" beside it
    (WritingPost.css). */
function SectionHeading({ id, title }: { id: string; title: string }) {
  return (
    <h2 id={id} className="post-heading">
      <a className="heading-link" href={`#${id}`}>
        {title}
      </a>
    </h2>
  );
}

function renderBlock(block: PostBlock, index: number, { updated, caption, asOf }: BlockContext): ReactElement {
  switch (block.type) {
    case 'paragraph':
      return (
        <p key={index}>
          <InlineText text={block.content} />
        </p>
      );
    case 'heading':
      // The id is the heading's words, for the post's "On this page" list
      // (PostContents) and for a shared link to the section.
      return <SectionHeading key={index} id={sectionId(block.content)} title={block.content} />;
    case 'update':
      // posts.ts checks this on import; this keeps the type honest.
      if (!updated) throw new Error('An update block needs the post to have an updated month.');
      return <SectionHeading key={index} id={updateId(updated)} title={updateTitle(updated)} />;
    case 'route':
      return (
        <div key={index} className="post-route">
          <RouteLine stops={block.stops} label={block.label} />
        </div>
      );
    case 'diagram':
      return (
        <div key={index} className="post-diagram">
          <Diagram spec={block.spec} />
        </div>
      );
    case 'code': {
      // The code HTML is highlighted at build time from my own snippets in
      // data/snippets, never from user input, so injecting it is safe. Its
      // tab stop (kept only while it scrolls, see useScrollStops) takes the
      // caption as its name while it has a stop.
      return (
        <figure key={index} className="post-code" data-short={isShort(block.content) || undefined}>
          <figcaption id={caption}>
            {block.filename || block.language}
            {asOf && (
              <>
                ,{' '}
                <a
                  className="link meta-link"
                  href={asOf.href}
                  aria-label={`${asOf.words} (see the update)`}
                  onClick={() => asOf.follow(caption)}
                >
                  {asOf.words}
                </a>
              </>
            )}
          </figcaption>
          <div
            className="post-code-frame"
            dangerouslySetInnerHTML={{ __html: labelCodeBlock(block.content, caption) }}
          />
        </figure>
      );
    }
  }
}

// Short enough to print whole (WritingPost.css). Firefox ignores orphans
// and widows, so a block that may break could leave one line on a page.
const SHORT_LINES = 12;

function isShort(html: string): boolean {
  return (html.match(/class="line"/g) ?? []).length < SHORT_LINES;
}

export default PostBlocks;
