import { Fragment, type ReactNode } from 'react';
import { splitCompounds } from '../utils/compounds';
import { HELD } from '../utils/keep';
import './InlineText.css';

interface InlineTextProps {
  text: string;
}

// A run of prose from the data files, where text between backticks is code.
// Used by posts, the projects' decisions, notes, and figure captions, and
// the Work entries, so an identifier or a hyphenated word wraps the same
// way everywhere.
function InlineText({ text }: InlineTextProps) {
  return <>{withHeldRuns(text)}</>;
}

// A run from `hold()` (utils/keep.ts) stays on one line until very large
// text makes it wider than the line (InlineText.css). Odd pieces are held.
function withHeldRuns(text: string): ReactNode[] {
  return text.split(HELD).map((piece, i) =>
    i % 2 === 1 ? (
      <span key={i} className="held">
        {withInlineCode(piece)}
      </span>
    ) : (
      <Fragment key={i}>{withInlineCode(piece)}</Fragment>
    ),
  );
}

// `findAll` reads as an identifier, not a word. Even pieces are prose, odd
// pieces are code. An unmatched backtick leaves the text as plain prose
// rather than turning the rest into code.
function withInlineCode(text: string): ReactNode[] {
  const pieces = text.split('`');
  if (pieces.length % 2 === 0) return keepCompounds(text, 0);
  return pieces.flatMap<ReactNode>((piece, i) =>
    i % 2 === 1
      ? [<InlineCode key={i} code={piece} beforePunct={/^[.,;:)!?]/.test(pieces[i + 1])} />]
      : keepCompounds(piece, i),
  );
}

// A hyphenated word in prose ("lock-free") doesn't break at its hyphen, up
// to the same MAX_UNBROKEN as code. `at` keeps the keys unique across the
// prose pieces.
function keepCompounds(prose: string, at: number): ReactNode[] {
  return splitCompounds(prose, MAX_UNBROKEN).map(({ text, whole }, j) =>
    whole ? (
      <span key={`${at}-${j}`} className="nowrap">
        {text}
      </span>
    ) : (
      text
    ),
  );
}

// Code up to MAX_UNBROKEN characters (`go test -race`, `sync.RWMutex`),
// about 200px, well inside a phone's text column, stays on one line, and so
// does a longer single name with no dot or paren to wrap at
// (`X-XSRF-TOKEN`), instead of breaking at a hyphen. Longer identifiers
// keep their breaks after dots, and longer code with spaces (SQL) wraps at
// the spaces. Hyphenated words in prose use the same limit (keepCompounds).
const MAX_UNBROKEN = 24;

// A name (`sync.RWMutex`, `populateNodeMetadata`) has no break point of
// its own, so it stays whole without nowrap and can still break as a last
// resort when it's wider than the line (large text on a 280px phone).
const NAME = /^[\w.()]+$/;

// Punctuation right after code (`go vet`, ...) would sit a padding's width
// away, like a stray space, so the code gives back part of its right padding.
function InlineCode({ code, beforePunct }: { code: string; beforePunct: boolean }) {
  const whole = code.length <= MAX_UNBROKEN || !/[.(\s]/.test(code);
  const className = [
    'inline-code',
    whole && (NAME.test(code) ? 'inline-code--name' : 'inline-code--whole'),
    beforePunct && 'inline-code--tight',
  ]
    .filter(Boolean)
    .join(' ');
  return <code className={className}>{whole ? code : breakAfterDots(code)}</code>;
}

// Long identifiers like repository.findByPath(path) may wrap after a dot or
// an opening paren, instead of in the middle of a word.
function breakAfterDots(code: string): ReactNode[] {
  return code
    .split(/(?<=[.(])/)
    .flatMap((part, i) => (i === 0 ? [part] : [<wbr key={i} />, part]));
}

export default InlineText;
