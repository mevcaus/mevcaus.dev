// Checks the diagrams in src/data/diagrams.ts without a browser:
// every diagram fits a 320px phone (288px), every label and stop stays
// inside its drawing, no label overlaps another label, a stop, or a line,
// and no label sits about as near two lines (so it can't be read as the
// other line's). Labels are 12px Plex Mono,
// which is 7.2px a character, so their boxes can be worked out from the
// text alone.
//
//   node scripts/check-diagrams.mjs
//
// Runs as part of `npm run lint`. Exits 1 and lists what's wrong if any
// check fails.

import { readFileSync } from 'node:fs';
import ts from 'typescript';

const MAX_WIDTH = 288;
const CHAR = 7.2; // 12px Plex Mono advance
const ASCENT = 9; // cap height and a little, above the baseline
const DESCENT = 3; // below the baseline (commas, the tail of a p)
const STOP_RADIUS = 6; // 4.5 plus half the 1.5 stroke, rounded up
const HALF_STROKE = 0.75; // lines are 1.5px
// A label belongs to the nearest line above or below it. The next nearest
// has to be at least this many times as far, or the label is ambiguous.
const NEAREST_RATIO = 1.5;

/** @typedef {import('../src/data/diagrams').DiagramLabel} DiagramLabel */
/** @typedef {import('../src/data/diagrams').DiagramSpec} DiagramSpec */
/** @typedef {{ left: number, right: number, top: number, bottom: number }} Box */

const source = readFileSync(new URL('../src/data/diagrams.ts', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
});
/** @type {Record<string, DiagramSpec>} */
const diagrams = await import(`data:text/javascript,${encodeURIComponent(outputText)}`);

/**
 * The box a label covers, from its anchor, length, and baseline.
 * @param {DiagramLabel} label
 * @returns {Box}
 */
function labelBox({ x, y, text, anchor = 'start' }) {
  const width = text.length * CHAR;
  const left = anchor === 'start' ? x : anchor === 'middle' ? x - width / 2 : x - width;
  return { left, right: left + width, top: y - ASCENT, bottom: y + DESCENT };
}

/**
 * The boxes the lines cover. Diagrams draw only straight runs, so path data
 * is M, H, and V commands with absolute coordinates; anything else throws.
 * @param {string} path
 * @returns {Box[]}
 */
function lineBoxes(path) {
  const tokens = path.trim().split(/\s+/);
  /** @type {Box[]} */
  const boxes = [];
  let x = NaN;
  let y = NaN;
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    const command = token[0];
    const value = Number(token.slice(1));
    if (command === 'M') {
      x = value;
      y = Number(tokens[++i]);
      continue;
    }
    const [toX, toY] = command === 'H' ? [value, y] : command === 'V' ? [x, value] : [NaN, NaN];
    if (Number.isNaN(toX) || Number.isNaN(toY)) throw new Error(`can't read "${token}" in "${path}"`);
    boxes.push({
      left: Math.min(x, toX) - HALF_STROKE,
      right: Math.max(x, toX) + HALF_STROKE,
      top: Math.min(y, toY) - HALF_STROKE,
      bottom: Math.max(y, toY) + HALF_STROKE,
    });
    [x, y] = [toX, toY];
  }
  return boxes;
}

/** @param {Box} a @param {Box} b */
function overlaps(a, b) {
  return a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
}

/** @type {string[]} */
const problems = [];

for (const [name, spec] of Object.entries(diagrams)) {
  const fail = (/** @type {string} */ message) => problems.push(`${name}: ${message}`);

  if (spec.width > MAX_WIDTH) fail(`${spec.width}px wide, more than ${MAX_WIDTH}px`);

  const boxes = spec.labels.map((label) => ({ label, box: labelBox(label) }));
  for (const { label, box } of boxes) {
    if (box.left < 0 || box.right > spec.width || box.top < 0 || box.bottom > spec.height) {
      fail(`"${label.text}" runs outside the ${spec.width}x${spec.height} drawing`);
    }
  }

  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      if (overlaps(boxes[i].box, boxes[j].box)) {
        fail(`"${boxes[i].label.text}" overlaps "${boxes[j].label.text}"`);
      }
    }
  }

  for (const { x, y } of spec.stops) {
    if (x - STOP_RADIUS < 0 || x + STOP_RADIUS > spec.width || y - STOP_RADIUS < 0 || y + STOP_RADIUS > spec.height) {
      fail(`the stop at ${x},${y} runs outside the drawing`);
    }
    const stop = { left: x - STOP_RADIUS, right: x + STOP_RADIUS, top: y - STOP_RADIUS, bottom: y + STOP_RADIUS };
    for (const { label, box } of boxes) {
      if (overlaps(box, stop)) fail(`"${label.text}" overlaps the stop at ${x},${y}`);
    }
  }

  const lines = [...spec.lines, ...(spec.dashed ?? [])].flatMap((path) =>
    lineBoxes(path).map((line) => ({ path, line })),
  );
  for (const { path, line } of lines) {
    for (const { label, box } of boxes) {
      if (overlaps(box, line)) fail(`"${label.text}" overlaps the line "${path}"`);
    }
  }

  // Gaps from each label to the horizontal runs it sits over or under.
  for (const { label, box } of boxes) {
    const gaps = lines
      .filter(({ line }) => line.bottom - line.top < line.right - line.left)
      .filter(({ line }) => line.left < box.right && box.left < line.right)
      .map(({ line }) => Math.max(line.top - box.bottom, box.top - line.bottom))
      .sort((a, b) => a - b);
    if (gaps.length > 1 && gaps[1] < gaps[0] * NEAREST_RATIO) {
      fail(`"${label.text}" is ${gaps[0].toFixed(1)}px from one line and ${gaps[1].toFixed(1)}px from another`);
    }
  }
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}

console.log(`${Object.keys(diagrams).length} diagrams fit.`);
