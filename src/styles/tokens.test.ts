// Run with `npm test`. tokens.css writes each color twice: as a
// light-dark() pair, and as plain values for browsers without light-dark().
// This keeps the two in step, and the fallback where it can take effect.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('./tokens.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

const pairMatches = [...css.matchAll(/(--[\w-]+):\s*light-dark\(\s*([^,]+?)\s*,\s*([^;]+?)\s*\);/g)];
const pairs = new Map(pairMatches.map(([, name, light, dark]) => [name, { light, dark }]));

const fallbackStart = css.indexOf('@supports not (color: light-dark(');

/** The custom properties set by the first `selector {` block in the fallback,
    and the text from the fallback's start up to that block. */
function fallback(selector: string): { values: Map<string, string>; before: string } {
  const start = css.indexOf(`${selector} {`, fallbackStart);
  assert.ok(fallbackStart >= 0 && start >= 0, `tokens.css has no fallback ${selector} block`);
  const open = css.indexOf('{', start);
  const body = css.slice(open + 1, css.indexOf('}', open));
  const values = new Map([...body.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]));
  return { values, before: css.slice(fallbackStart, start) };
}

describe('tokens.css fallback colors', () => {
  test('there are pairs to check', () => {
    assert.ok(pairs.size >= 9, `found ${pairs.size} light-dark() pairs`);
  });

  test('the fallback comes after every pair, so it wins where it applies', () => {
    const late = pairMatches.filter((m) => m.index > fallbackStart).map(([, name]) => name);
    assert.deepEqual(late, [], 'pairs after the fallback');
  });

  const sides = [
    { selector: ':root', side: 'light', media: null },
    { selector: ":root[data-theme='dark']", side: 'dark', media: '@media screen {' },
    { selector: ':root:not([data-theme])', side: 'dark', media: '@media screen and (prefers-color-scheme: dark) {' },
  ] as const;

  for (const { selector, side, media } of sides) {
    test(`${selector} sets each pair's ${side} value${media ? `, inside ${media}` : ''}`, () => {
      const { values, before } = fallback(selector);
      for (const [name, pair] of pairs) assert.equal(values.get(name), pair[side], name);
      assert.equal(values.size, pairs.size, 'the fallback sets a color with no pair');
      // Each dark block sits in its own screen-only query (print stays
      // light), and the light block in none.
      const lastMedia = before.lastIndexOf('@media');
      if (media) assert.equal(before.slice(lastMedia).trim().startsWith(media), true, `${selector} is not inside ${media}`);
      else assert.equal(lastMedia, -1, `${selector} is inside a media query`);
    });
  }
});

describe('tokens.css with more contrast', () => {
  const start = css.indexOf('@media (prefers-contrast: more)');
  const block = css.slice(start, css.indexOf('}', start) + 1);

  test('labels take the second gray', () => {
    assert.ok(start >= 0, 'no prefers-contrast block');
    assert.match(block, /\{\s*--text-3:\s*var\(--text-2\);\s*\}/);
  });

  // The fallback's dark blocks are (0,2,0), so the override needs selectors
  // as specific and a place after them, or old Safari drops it.
  test('it comes after the fallback, as specific as its dark blocks', () => {
    assert.ok(start > fallbackStart && start > css.lastIndexOf(":root:not([data-theme]) {"), 'before the fallback');
    assert.match(block, /:root:not\(\[data-theme\]\),\s*:root\[data-theme\]\s*\{/);
  });
});
