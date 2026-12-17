import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { POST_INDEX } from './postIndex.ts';
import { CARD_LEAD } from './contact.ts';

// Each post's link preview is a committed PNG, drawn by scripts/og_image.py,
// which saves the title and lead it drew in the PNG's text chunks. A renamed
// post or a new ask would otherwise ship a card (and a hash) that still says
// the old words while the alt text says the new ones.

const FIX = 'run python3 scripts/og_image.py';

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
    test(`${post.slug} says the post's title and the lead`, () => {
      let png: Buffer;
      try {
        png = readFileSync(new URL(`../../public/og/${post.slug}.png`, import.meta.url));
      } catch {
        assert.fail(`public/og/${post.slug}.png is missing: ${FIX}`);
      }
      const text = pngText(png);
      assert.equal(text.get('Title'), post.title, `the card's title is out of date: ${FIX}`);
      assert.equal(text.get('Lead'), CARD_LEAD, `the card's lead is out of date: ${FIX}`);
    });
  }
});

// Search results cut a description at about 160 characters, so a post whose
// description runs longer gives its meta tags a shorter `preview`.
describe("each post's meta description", () => {
  for (const post of POST_INDEX) {
    test(`${post.slug} fits a search result`, () => {
      const meta = 'preview' in post ? post.preview : post.description;
      assert.ok(meta.length <= 160, `${meta.length} characters; give the post a shorter preview`);
    });
  }
});
