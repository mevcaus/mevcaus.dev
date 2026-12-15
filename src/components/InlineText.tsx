import type { ReactNode } from 'react';
import { splitCompounds } from '../utils/compounds';
import './InlineText.css';

interface InlineTextProps {
  text: string;
}

// A run of prose from the data files, where text between backticks is code.
// Used by posts, the projects' decisions and "What I'd change" lines, and
// the Work entries, so an identifier or a hyphenated word wraps the same
// way everywhere.
function InlineText({ text }: InlineTextProps) {
  return <>{withInlineCode(text)}</>;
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

// A single name with no dot or paren to wrap at (`X-XSRF-TOKEN`) stays on
// one line instead of breaking at a hyphen, and so does a command up to
// MAX_UNBROKEN characters (`go test -race`), about 200px, well inside a
// phone's text column. Identifiers keep their breaks after dots, and longer
// code with spaces (SQL) wraps at the spaces. Hyphenated words in prose use
// the same limit (keepCompounds).
const MAX_UNBROKEN = 24;

// Punctuation right after code (`go vet`, ...) would sit a padding's width
// away, like a stray space, so the code gives back part of its right padding.
function InlineCode({ code, beforePunct }: { code: string; beforePunct: boolean }) {
  const parts = breakAfterDots(code);
  const whole = parts.length === 1 && (code.length <= MAX_UNBROKEN || !/\s/.test(code));
  const className = ['inline-code', whole && 'inline-code--whole', beforePunct && 'inline-code--tight']
    .filter(Boolean)
    .join(' ');
  return <code className={className}>{parts}</code>;
}

// Long identifiers like repository.findByPath(path) may wrap after a dot or
// an opening paren, instead of in the middle of a word.
function breakAfterDots(code: string): ReactNode[] {
  return code
    .split(/(?<=[.(])/)
    .flatMap((part, i) => (i === 0 ? [part] : [<wbr key={i} />, part]));
}

export default InlineText;
