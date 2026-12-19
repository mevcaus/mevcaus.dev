// Highlights a post's code snippet (src/data/snippets) into HTML whose
// colors are CSS variables, set per theme in WritingPost.css. vite.config.ts
// calls it at build time for every `?highlight` import.
import { codeToHtml, createCssVariablesTheme } from 'shiki';

/** @typedef {import('hast').Element} Element */
/** @typedef {import('hast').ElementContent} ElementContent */

// Where a code line may wrap, like an editor's soft wrap: after an open
// paren that has arguments, after ", " and " = ", before " + ", before a
// chained call, and before a method's name where it's declared.
const BREAKS = [
  /(?<=\()(?!\))/g,
  /(?<=, )/g,
  /(?<= = )/g,
  /(?<= )(?=\+ )/g,
  /(?<=\))(?=\.)/g,
  /(?<=[\w>] )(?<!new )(?=\w+\()/g,
];
// More places, used only on phones narrower than 400px (or 25em, with
// larger text; WritingPost.css) and only inside a part too wide to fit
// there on its own: before a dot on a name (a call, a field, `.class`),
// between a declared type and its variable, before a ==, !=, && or ||,
// and at the spaces of a long string.
const TIGHT_BREAKS = [
  /(?<=\w)(?=\.[A-Za-z_])/g,
  /(?<=[\w>] )(?=\w+ = )/g,
  /(?<= )(?=(?:[!=]=|&&|\|\|) )/g,
];
const LONG_STRING = 24;
// Characters that fit a code box at 320px, less one to spare: 288px of
// 12px Plex Mono (tokens.css) is 40 at 0.6em each. Every wider screen fits
// more. A wrapped part starts HANG past the line's indent (WritingPost.css).
const NARROW_COLUMNS = 39;
const HANG = 6;

/**
 * Finds the string literals in a line and where a trailing `//` comment
 * starts, so breaks stay out of both.
 * @param {string} text
 */
function scan(text) {
  /** @type {[number, number][]} */
  const strings = [];
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '/' && text[i + 1] === '/') return { strings, end: i };
    if (c !== '"' && c !== "'") continue;
    let j = i + 1;
    while (j < text.length && text[j] !== c) j += text[j] === '\\' ? 2 : 1;
    strings.push([i, j + 1]);
    i = j;
  }
  return { strings, end: text.length };
}

/** @param {string} text @param {RegExp[]} patterns */
const offsets = (text, patterns) =>
  patterns.flatMap((pattern) => [...text.matchAll(pattern)].map((m) => m.index));

/** @param {string} className @param {ElementContent[]} children @returns {Element} */
const span = (className, children) => ({
  type: 'element',
  tagName: 'span',
  properties: { className: [className] },
  children,
});

/** @type {Element} */
const WBR = { type: 'element', tagName: 'wbr', properties: {}, children: [] };

/**
 * Regroups a code line's tokens so it wraps only at its break points. Each
 * stretch between two breaks is a span.part that doesn't wrap, with a
 * <wbr> between parts. Parts split only by tight breaks sit together in a
 * span.run, whose own <wbr>s count only on phones under 400px (or 25em)
 * (WritingPost.css). A <wbr> adds no text, so copied code is unchanged.
 * @param {Element} node @param {string} text
 */
function addBreaks(node, text) {
  const indent = text.length - text.trimStart().length;
  const { strings, end } = scan(text);
  const inString = (/** @type {number} */ i) => strings.some(([s, e]) => i > s && i < e);
  const usable = (/** @type {number} */ i) => i > indent && i < end && !inString(i);
  const breaks = new Set(offsets(text, BREAKS).filter(usable));
  const tight = new Set(offsets(text, TIGHT_BREAKS).filter(usable));
  for (const [s, e] of strings) {
    if (e - s < LONG_STRING) continue;
    for (let i = s + 1; i < e - 1; i++) if (text[i - 1] === ' ') tight.add(i);
  }
  // A tight break counts only inside a part that runs past NARROW_COLUMNS
  // on its own, so a part that fits never splits just because it can.
  const edges = [0, ...[...breaks].sort((a, b) => a - b), text.length];
  for (const i of tight) {
    const k = edges.findIndex((edge) => edge > i);
    const width = text.slice(edges[k - 1], edges[k]).trimEnd().length + (k === 1 ? 0 : indent + HANG);
    if (breaks.has(i) || width <= NARROW_COLUMNS) tight.delete(i);
  }
  // The space before a break goes outside its part, so it hangs at the end
  // of a line like prose instead of taking a column.
  const spaces = new Set([...breaks].filter((i) => text[i - 1] === ' ').map((i) => i - 1));
  const cuts = [...new Set([...breaks, ...tight, ...spaces])].sort((a, b) => a - b);
  // A long string that splits at its spaces starts its own line on phones
  // (WritingPost.css), so its first words never trail the code before it.
  const ownLine = new Set(
    strings.filter(([s, e]) => breaks.has(s) && [...tight].some((i) => i > s && i < e)).map(([s]) => s),
  );

  /** @type {Element[][][]} runs of parts of token pieces */
  const runs = [[[]]];
  /** @type {{ own: boolean, space?: Element }[]} */
  const ends = [{ own: false }];
  let start = 0;
  for (const token of node.children) {
    // Shiki wraps every token in a span. If that changes, fail the build
    // rather than count offsets wrong.
    if (token.type !== 'element') throw new Error(`expected a token span, got ${token.type}`);
    const value = token.children.map((c) => (c.type === 'text' ? c.value : '')).join('');
    const stop = start + value.length;
    // A token that spans a break is cut into pieces with the same colors.
    const edges = [start, ...cuts.filter((i) => i > start && i < stop), stop];
    for (let k = 0; k < edges.length - 1; k++) {
      const [from, to] = [edges[k], edges[k + 1]];
      if (breaks.has(from)) {
        runs.push([[]]);
        ends.push({ own: ownLine.has(from) });
      } else if (tight.has(from)) runs[runs.length - 1].push([]);
      const piece = /** @type {Element} */ (
        edges.length === 2
          ? token
          : { ...token, children: [{ type: 'text', value: text.slice(from, to) }] }
      );
      const run = runs[runs.length - 1];
      if (spaces.has(from)) ends[ends.length - 1].space = piece;
      else run[run.length - 1].push(piece);
    }
    start = stop;
  }

  const join = (/** @type {Element[]} */ items) => items.flatMap((item, i) => (i ? [WBR, item] : [item]));
  node.children = join(
    runs.map((run, k) => {
      const { own, space } = ends[k];
      const parts = join(run.map((part) => span('part', part)));
      return span(own ? 'run run-string' : 'run', space ? [...parts, space] : parts);
    }),
  );
}

const BASE = createCssVariablesTheme({ name: 'ink', fontStyle: false });

// Shiki's base theme files Java type names under keyword, but only where
// they declare something (the `FileTreeNode` in `FileTreeNode node = new
// FileTreeNode(` would get two inks), and reads generics' angle brackets as
// operators. Types and operators take the code's own ink; only words like
// private, new, and return stay keywords.
const INK = {
  ...BASE,
  tokenColors: [
    ...(BASE.tokenColors ?? []),
    {
      scope: ['storage.type.java', 'storage.type.generic.java', 'storage.type.object.array.java', 'keyword.operator'],
      settings: { foreground: 'var(--shiki-foreground)' },
    },
  ],
};

/**
 * Each token's color is a CSS variable by kind (--shiki-token-keyword and so
 * on), which WritingPost.css sets from the site's own ink tokens, so code
 * follows the theme like the prose does. The pre's inline colors are
 * dropped; the stylesheet gives it --bg-code. Every line gets its
 * leading spaces as --indent, so on a narrow screen it can wrap and hang
 * under its own text (WritingPost.css). A `//` comment line gets the class
 * line-comment and wraps like prose; a code line gets break points.
 * @param {string} code @param {string} lang @returns {Promise<string>}
 */
export const highlight = (code, lang) => {
  const lines = code.split('\n');
  return codeToHtml(code, {
    lang,
    theme: INK,
    transformers: [
      {
        pre(node) {
          delete node.properties.style;
        },
        line(node, line) {
          const text = lines[line - 1];
          const rest = text.trimStart();
          node.properties.style = `--indent:${text.length - rest.length}ch`;
          if (rest.startsWith('//')) {
            this.addClassToHast(node, 'line-comment');
          } else {
            addBreaks(node, text);
          }
        },
      },
    ],
  });
};
