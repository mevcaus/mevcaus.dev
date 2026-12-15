// Checks the project diagrams in src/data/diagrams.ts without a browser:
// every diagram fits a 320px phone (288px), every label and stop stays
// inside its drawing, and no two labels overlap. Labels are 12px Plex Mono,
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
  }
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}

console.log(`${Object.keys(diagrams).length} diagrams fit.`);
