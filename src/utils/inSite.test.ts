// Run with `npm test`. Node strips the types, so no build step is needed.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { isInSitePage } from './inSite.ts';

describe('isInSitePage', () => {
  test('pages of this site go through the router', () => {
    for (const href of ['/', '/writing', '/writing/a-post', '/#contact', '/writing?x=1']) {
      assert.equal(isInSitePage(href), true, href);
    }
  });

  test('files, other sites, mail, and anchors are plain links', () => {
    for (const href of ['/resume.pdf', '/encore-alert.png', '/writing/a.html', '//host/x', 'https://github.com/mevcaus', 'mailto:me@example.com', '#top']) {
      assert.equal(isInSitePage(href), false, href);
    }
  });
});
