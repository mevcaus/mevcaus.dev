// Run with `npm test`. Node strips the types, so no build step is needed.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { closingLinks } from './closingLinks.ts';

const WRITE_UP = { label: 'Write-up', href: '/writing/post' };
const REPO = 'https://github.com/mevcaus/repo';

describe('closingLinks', () => {
  test('adds the repo after a project\'s own links', () => {
    assert.deepEqual(closingLinks([WRITE_UP], REPO), [
      WRITE_UP,
      { label: 'Code on GitHub', href: REPO },
    ]);
  });

  test('gives a repo with no other links no row', () => {
    assert.deepEqual(closingLinks([], REPO), []);
  });

  test('keeps a project\'s own links when it has no repo', () => {
    assert.deepEqual(closingLinks([WRITE_UP], null), [WRITE_UP]);
  });
});
