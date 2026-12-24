import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { POST_INDEX, writeUpLink } from './postIndex.ts';
import { HELD } from '../utils/keep.ts';

// What InlineText shows: the label with its hold markers taken out.
const shown = (label: string): string => label.replace(HELD, '$1');

describe('writeUpLink', () => {
  for (const { slug, title } of POST_INDEX) {
    test(`${slug}: the plain label is the title`, () => {
      assert.equal(writeUpLink(slug).label, `Write-up: ${title}`);
    });

    test(`${slug}: with what it's about, it shows the whole title`, () => {
      const { label, href } = writeUpLink(slug, 'a test');
      assert.equal(shown(label), `Write-up on a test: ${title}`, 'a word was lost or added');
      assert.equal(href, `/writing/${slug}`);
    });

    test(`${slug}: the title's first two runs hold together`, () => {
      const held = [...writeUpLink(slug, 'a test').label.matchAll(HELD)].map((m) => m[1]);
      // A `keep` phrase is one run: its no-break spaces don't split it.
      const runs = title.split(' ');
      const expected = runs.length > 1 ? [`${runs[0]} ${runs[1]}`] : [];
      assert.deepEqual(held, expected);
    });
  }
});
