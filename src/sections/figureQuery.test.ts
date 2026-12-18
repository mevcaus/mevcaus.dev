// Run with `npm test`. Projects.tsx picks a figure's phone version with
// NARROW_SCREEN, and Projects.css caps the figure with the same query. Node
// can't load the .tsx, so this reads both as text.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (file: string) => readFileSync(new URL(file, import.meta.url), 'utf8');

test("Projects.css caps a phone figure with Projects.tsx's NARROW_SCREEN query", () => {
  const query = read('./Projects.tsx').match(/const NARROW_SCREEN = '([^']+)';/)?.[1];
  assert.ok(query, 'Projects.tsx has no NARROW_SCREEN');
  const css = read('./Projects.css');
  assert.ok(css.includes(`@media ${query} {\n  .project-figure {`), `Projects.css has no @media ${query} rule for .project-figure`);
});
