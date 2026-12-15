import type { ReactNode } from 'react';
import LinkTo from './LinkTo';
import './InlineText.css';

interface InlineTextProps {
  text: string;
}

// A run of prose from the data files, with two small marks: text between
// backticks is code, and [label](href) is a link. Used by posts and by the
// project decisions, so an identifier looks the same in both.
function InlineText({ text }: InlineTextProps) {
  return <>{withInlineCode(text)}</>;
}

// `findAll` reads as an identifier, not a word. Even pieces are prose, odd
// pieces are code. An unmatched backtick leaves the text as plain prose
// rather than turning the rest into code.
function withInlineCode(text: string): ReactNode[] {
  const pieces = text.split('`');
  if (pieces.length % 2 === 0) return withLinks(text, 'p');
  return pieces.flatMap<ReactNode>((piece, i) =>
    i % 2 === 1 ? [<InlineCode key={i} code={piece} />] : withLinks(piece, `p${i}`)
  );
}

// A single name with no dot or paren to wrap at (`X-XSRF-TOKEN`) stays on
// one line instead of breaking at a hyphen. Longer identifiers keep their
// breaks after dots, and code with spaces (SQL) wraps at the spaces.
function InlineCode({ code }: { code: string }) {
  const parts = breakAfterDots(code);
  const whole = parts.length === 1 && !/\s/.test(code);
  return (
    <code className={whole ? 'inline-code inline-code--whole' : 'inline-code'}>{parts}</code>
  );
}

// Code is split out first, so brackets inside an identifier stay code.
// LinkTo picks the router or a plain link. Hrefs can't contain ")" or
// spaces.
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

function withLinks(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    const [whole, label, href] = match;
    const at = match.index;
    if (at > last) nodes.push(text.slice(last, at));
    nodes.push(<LinkTo key={`${keyPrefix}-${at}`} link={{ label, href }} className="link" />);
    last = at + whole.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

// Long identifiers like repository.findByPath(path) may wrap after a dot or
// an opening paren, instead of in the middle of a word.
function breakAfterDots(code: string): ReactNode[] {
  return code
    .split(/(?<=[.(])/)
    .flatMap((part, i) => (i === 0 ? [part] : [<wbr key={i} />, part]));
}

export default InlineText;
