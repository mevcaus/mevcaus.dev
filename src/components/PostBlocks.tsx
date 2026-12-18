import type { ReactElement } from 'react';
import type { PostBlock } from '../data/posts';
import { updateId, type UpdateMonth } from '../data/postIndex';
import { formatMonth } from '../utils/date';
import { labelCodeBlock } from '../utils/codeBlock';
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

/** A post's body, block by block. */
function PostBlocks({ blocks, date, updated }: PostBlocksProps) {
  // Once a post has an update, the code above it may no longer match the
  // repo, so those captions say which month the code is from. No-break
  // spaces, so a narrow caption wraps after the file name, not inside it.
  const updateAt = blocks.findIndex((block) => block.type === 'update');
  const month = formatMonth(date.slice(0, 7), { long: true });
  const asOf = `, ${`as of ${month}`.replace(/ /g, '\u00a0')}`;
  return (
    <>{blocks.map((block, i) => renderBlock(block, i, updated, updateAt > i ? asOf : ''))}</>
  );
}

function renderBlock(
  block: PostBlock,
  index: number,
  updated: UpdateMonth | undefined,
  codeAsOf: string,
): ReactElement {
  switch (block.type) {
    case 'paragraph':
      return (
        <p key={index}>
          <InlineText text={block.content} />
        </p>
      );
    case 'heading':
      return (
        <h2 key={index} className="post-heading">
          {block.content}
        </h2>
      );
    case 'update':
      // posts.ts checks this on import; this keeps the type honest.
      if (!updated) throw new Error('An update block needs the post to have an updated month.');
      return (
        <h2 key={index} id={updateId(updated)} className="post-heading">
          Update, {formatMonth(updated, { long: true })}
        </h2>
      );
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
      // caption as its name while it has a stop. A page shows one post, so
      // the block's index is a unique id.
      const captionId = `post-code-${index}`;
      return (
        <figure key={index} className="post-code">
          <figcaption id={captionId}>
            {block.filename || block.language}
            {codeAsOf}
          </figcaption>
          <div
            className="post-code-frame"
            dangerouslySetInnerHTML={{ __html: labelCodeBlock(block.content, captionId) }}
          />
        </figure>
      );
    }
  }
}

export default PostBlocks;
