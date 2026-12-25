// Run with `npm test`. Node strips the types, so no build step is needed.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { isInSitePage, printedAddress } from './inSite.ts';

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

describe('printedAddress', () => {
  test('drops the scheme and www, and puts this site\'s paths under its domain', () => {
    assert.equal(printedAddress('https://github.com/mevcaus'), 'github.com/mevcaus');
    assert.equal(printedAddress('https://www.linkedin.com/in/mevcaus'), 'linkedin.com/in/mevcaus');
    assert.equal(printedAddress('/resume.pdf'), 'mevcaus.dev/resume.pdf');
    assert.equal(printedAddress('/writing/a-post'), 'mevcaus.dev/writing/a-post');
  });

  test('the home page prints as the bare domain', () => {
    assert.equal(printedAddress('/'), 'mevcaus.dev');
  });

  test('a #link has none, and an email link is its address', () => {
    assert.equal(printedAddress('#support-assistant'), '');
    assert.equal(printedAddress('mailto:mev@mevcaus.dev?subject=Hi'), 'mev@mevcaus.dev');
  });
});
