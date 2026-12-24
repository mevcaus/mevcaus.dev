import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { POST_INDEX } from './postIndex.ts';
import { CARD_DEGREE, CARD_LEAD } from './contact.ts';

// Each link preview is a committed PNG, drawn by scripts/og_image.py, which
// saves the title, lead, and degree it drew in the PNG's text chunks. A renamed
// post or a new ask would otherwise ship a card (and a hash) that still says
// the old words while the alt text says the new ones.

const FIX = 'run python3 scripts/og_image.py';

/** Compares words, not spacing: a moved no-break space can rewrap a card,
    but a card with the old wrap still says the right words. */
const plainSpaces = (text: string | undefined) => text?.replaceAll('\u00a0', ' ');

/** The tEXt chunks of a PNG, as key and value (Latin-1, per the spec). */
function pngText(png: Buffer): Map<string, string> {
  const text = new Map<string, string>();
  // After the 8-byte signature: length, type, data, and a CRC per chunk.
  for (let at = 8; at < png.length; ) {
    const length = png.readUInt32BE(at);
    const type = png.toString('latin1', at + 4, at + 8);
    if (type === 'tEXt') {
      const data = png.subarray(at + 8, at + 8 + length);
      const split = data.indexOf(0);
      text.set(data.toString('latin1', 0, split), data.toString('latin1', split + 1));
    }
    at += 12 + length;
  }
  return text;
}

describe("each post's link preview", () => {
  for (const post of POST_INDEX) {
    test(`${post.slug} says the post's title, the lead, and the degree`, () => {
      let png: Buffer;
      try {
        png = readFileSync(new URL(`../../public/og/${post.slug}.png`, import.meta.url));
      } catch {
        assert.fail(`public/og/${post.slug}.png is missing: ${FIX}`);
      }
      const text = pngText(png);
      assert.equal(plainSpaces(text.get('Title')), plainSpaces(post.title), `the card's title is out of date: ${FIX}`);
      assert.equal(plainSpaces(text.get('Lead')), plainSpaces(CARD_LEAD), `the card's lead is out of date: ${FIX}`);
      assert.equal(plainSpaces(text.get('Degree')), plainSpaces(CARD_DEGREE), `the card's degree is out of date: ${FIX}`);
    });
  }
});

describe('the home link preview', () => {
  test('its card and alt text give the degree', () => {
    const card = pngText(readFileSync(new URL('../../public/og-image.png', import.meta.url)));
    assert.equal(plainSpaces(card.get('Degree')), plainSpaces(CARD_DEGREE), `the home card's degree is out of date: ${FIX}`);
    const html = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
    const alts = [...html.matchAll(/:image:alt" content="([^"]*)"/g)].map((match) => match[1]);
    assert.equal(alts.length, 2, 'index.html should have og:image:alt and twitter:image:alt');
    for (const alt of alts) assert.ok(alt.includes(`${CARD_DEGREE}.`), `an image alt in index.html doesn't say "${CARD_DEGREE}."`);
  });
});

// Search results cut a description at about 160 characters. Link previews
// (og, twitter) show more, so they keep the degree's month.
describe('the home meta description', () => {
  test('fits a search result', () => {
    const html = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
    const meta = html.match(/name="description"\s+content="([^"]*)"/);
    assert.ok(meta, 'index.html has no meta description');
    assert.ok(meta[1].length <= 160, `${meta[1].length} characters, over 160; shorten it in index.html`);
  });
});

// Search results cut a description at about 160 characters, so a post whose
// description runs longer gives its meta tags a shorter `preview`.
describe("each post's meta description", () => {
  for (const post of POST_INDEX) {
    test(`${post.slug} fits a search result`, () => {
      const meta = 'preview' in post ? post.preview : post.description;
      assert.ok(meta.length <= 160, `${meta.length} characters, over 160; give the post a shorter preview`);
    });
  }
});
