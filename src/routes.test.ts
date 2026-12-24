import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { matchRoute, routePath, safeDecode } from './routes.ts';
import { POST_INDEX, postLink } from './data/postIndex.ts';

describe('matchRoute', () => {
  test('matches each page', () => {
    assert.deepEqual(matchRoute('/'), { page: 'home' });
    assert.deepEqual(matchRoute('/resume'), { page: 'resume' });
    assert.deepEqual(matchRoute('/writing'), { page: 'writing' });
    assert.deepEqual(matchRoute('/writing/shipping-a-feature-end-to-end'), {
      page: 'post',
      slug: 'shipping-a-feature-end-to-end',
    });
  });

  test('ignores a trailing slash and the case of the section', () => {
    assert.deepEqual(matchRoute('/writing/'), { page: 'writing' });
    assert.deepEqual(matchRoute('/Writing'), { page: 'writing' });
    assert.deepEqual(matchRoute('/RESUME/'), { page: 'resume' });
    assert.deepEqual(matchRoute('/Writing/shipping-a-feature-end-to-end/'), {
      page: 'post',
      slug: 'shipping-a-feature-end-to-end',
    });
  });

  test('matches a post by its decoded slug', () => {
    assert.deepEqual(matchRoute('/writing/shipping%2Da-feature-end-to-end'), {
      page: 'post',
      slug: 'shipping-a-feature-end-to-end',
    });
  });

  test('a slug that is not a post is not found, as the server answers', () => {
    // A typo, another case, an old slug Cloudflare redirects before the app
    // loads, and encoding that doesn't decode.
    for (const path of [
      '/writing/shiping-a-feature-end-to-end',
      '/writing/Shipping-A-Feature-End-To-End',
      '/writing/one-field-eight-stops',
      '/writing/caf%C3%A9',
      '/writing/100%',
    ]) {
      assert.deepEqual(matchRoute(path), { page: 'notFound' }, path);
    }
  });

  test('anything else is not found', () => {
    for (const path of ['/missing', '/writing/a/b', '/writing//a', '/resume/x', '/projects']) {
      assert.deepEqual(matchRoute(path), { page: 'notFound' }, path);
    }
  });
});

describe('safeDecode', () => {
  test('decodes a whole path for the 404 page', () => {
    assert.equal(safeDecode('/caf%C3%A9/menu'), '/café/menu');
  });

  test('keeps a path as is when it is not valid encoding', () => {
    assert.equal(safeDecode('/%E0%A4%A'), '/%E0%A4%A');
  });
});

describe('routePath', () => {
  test('gives each page its own path, whatever case or slash it came by', () => {
    assert.equal(routePath(matchRoute('/')), '/');
    assert.equal(routePath(matchRoute('/RESUME/')), '/resume');
    assert.equal(routePath(matchRoute('/Writing')), '/writing');
    assert.equal(
      routePath(matchRoute('/Writing/shipping-a-feature-end-to-end/')),
      '/writing/shipping-a-feature-end-to-end',
    );
  });

  test('gives the 404 page no path', () => {
    assert.equal(routePath(matchRoute('/writing/a/b')), null);
    assert.equal(routePath(matchRoute('/writing/a%2Fb')), null);
    assert.equal(routePath(matchRoute('/missing')), null);
  });
});

describe('postLink', () => {
  test("links every post at the path the router opens it at, by the post's own title", () => {
    for (const meta of POST_INDEX) {
      const { href, title } = postLink(meta.slug);
      assert.deepEqual(matchRoute(href), { page: 'post', slug: meta.slug });
      assert.equal(title, meta.title);
    }
  });
});
