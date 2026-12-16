import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ROLE_PHRASE } from './contact.ts';

// The ask is worded by hand in three files the app can't import into:
// index.html (meta tags and JSON-LD), the link preview's HTML, and the
// README. A change to the ask in contact.ts has to reach all of them, or a
// shared link asks for something the page doesn't.

const read = (path: string) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');

/** Text as a reader sees it: tags dropped, no-break spaces as spaces,
    one space between words. */
const plain = (html: string) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|\u00a0/g, ' ')
    .replace(/\s+/g, ' ');

const phrase = plain(ROLE_PHRASE);

function assertAsks(text: string, where: string) {
  assert.ok(plain(text).includes(phrase), `${where} doesn't say "${phrase}"`);
}

describe('the ask outside the app', () => {
  test('every description and image alt in index.html says it', () => {
    const html = read('index.html');
    const tags = [
      ...html.matchAll(/(?:name|property)="([\w:]*(?:description|image:alt))"\s+content="([^"]*)"/g),
    ];
    const named = tags.map(([, name]) => name);
    for (const name of ['description', 'og:description', 'twitter:description', 'twitter:image:alt']) {
      assert.ok(named.includes(name), `index.html has no ${name} meta tag`);
    }
    for (const [, name, content] of tags) assertAsks(content, `index.html's ${name}`);

    const jsonLd = [...html.matchAll(/"description":\s*"([^"]*)"/g)];
    assert.ok(jsonLd.length > 0, 'index.html has no JSON-LD description');
    for (const [, description] of jsonLd) assertAsks(description, "index.html's JSON-LD");
  });

  test('the link preview says it', () => {
    const lead = read('scripts/og-image.html').match(/<p class="lead">([\s\S]*?)<\/p>/);
    assert.ok(lead, 'scripts/og-image.html has no lead paragraph');
    assertAsks(lead[1], 'the link preview');
  });

  test('the README says it', () => {
    assertAsks(read('README.md'), 'README.md');
  });
});
