// Run with `npm test`. Node strips the types, so no build step is needed.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { closingLinks } from './closingLinks.ts';

const WRITE_UP = { label: 'Write-up', href: '/writing/post' };
const REPO = 'https://github.com/mevcaus/repo';
const CODE = { label: 'Code on GitHub', href: REPO, hiddenContext: ' for Repo' };

describe('closingLinks', () => {
  test("adds the repo after a project's own links", () => {
    assert.deepEqual(closingLinks([WRITE_UP], REPO, 'Repo'), [WRITE_UP, CODE]);
  });

  test('gives a public repo with no other links a row of its own', () => {
    assert.deepEqual(closingLinks([], REPO, 'Repo'), [CODE]);
  });

  test('gives a project with no repo and no links no row', () => {
    assert.deepEqual(closingLinks([], null, 'Repo'), []);
  });

  test("keeps a project's own links when it has no repo", () => {
    assert.deepEqual(closingLinks([WRITE_UP], null, 'Repo'), [WRITE_UP]);
  });
});
