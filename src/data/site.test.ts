import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CURRENT_JOB, DEGREE } from './site.ts';
import { CARD_DEGREE, CARD_LEAD } from './contact.ts';
import { HERO } from './hero.ts';

// The job I have now is prose in places that can't import CURRENT_JOB:
// sentences in the hero and the Truckstop post, index.html's meta tags and
// JSON-LD, the link preview's HTML, and the README. When the job changes,
// this fails until every one of them says the new one.

const read = (path: string) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');

/** Text as a reader sees it, lowercase so a sentence can start with the job. */
const plain = (text: string) =>
  text
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|\u00a0|\\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .toLowerCase();

const job = plain(CURRENT_JOB);

function assertSays(text: string, where: string) {
  assert.ok(plain(text).includes(job), `${where} doesn't say "${job}"`);
}

describe('the current job everywhere it is written', () => {
  test('the hero and the link preview card lead say it', () => {
    assertSays(HERO.lead, "the hero's lead");
    assertSays(CARD_LEAD, 'CARD_LEAD (contact.ts)');
  });

  test("the Truckstop post's opening says it", () => {
    const source = read('src/data/posts.ts');
    const body = source.slice(source.indexOf("'shipping-a-feature-end-to-end': ["));
    const opening = body.match(/content:\s*("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/);
    assert.ok(opening, "posts.ts has no paragraph in the Truckstop post's body");
    assertSays(opening[1], "the Truckstop post's opening");
  });

  test('every description and image alt in index.html says it', () => {
    const html = read('index.html');
    const tags = [
      ...html.matchAll(/(?:name|property)="([\w:]*(?:description|image:alt))"\s+content="([^"]*)"/g),
      ...html.matchAll(/"(description)":\s*"([^"]*)"/g),
    ];
    assert.ok(tags.length >= 6, `index.html has ${tags.length} descriptions and alts, expected 6`);
    for (const [, name, content] of tags) assertSays(content, `index.html's ${name}`);
  });

  test('the home link preview and the README say it', () => {
    const lead = read('scripts/og-image.html').match(/<p class="lead">([\s\S]*?)<\/p>/);
    assert.ok(lead, 'scripts/og-image.html has no lead paragraph');
    assertSays(lead[1], 'the link preview');
    assertSays(read('README.md'), 'README.md');
  });
});

// The degree is a sentence on the page (DEGREE: the hero, /writing) and a
// short line on the link preview cards (CARD_DEGREE), which abbreviates
// the month. If one changes, this fails until the other says the same.
describe('the degree everywhere it is written', () => {
  const MONTH = /\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.? (\d{4})\b/;

  test('the page and the link preview cards name the same degree, school, and month', () => {
    const page = plain(DEGREE);
    const card = plain(CARD_DEGREE);
    for (const part of ['bs in computer science', 'boise state']) {
      assert.ok(page.includes(part), `DEGREE (site.ts) doesn't say "${part}"`);
      assert.ok(card.includes(part), `CARD_DEGREE (contact.ts) doesn't say "${part}"`);
    }
    const [, pageMonth, pageYear] = page.match(MONTH) ?? [];
    const [, cardMonth, cardYear] = card.match(MONTH) ?? [];
    assert.ok(pageMonth && cardMonth, 'DEGREE or CARD_DEGREE has no month and year');
    assert.equal(cardMonth, pageMonth, 'the cards and the page name different months');
    assert.equal(cardYear, pageYear, 'the cards and the page name different years');
  });
});
