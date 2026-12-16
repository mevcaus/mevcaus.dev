import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { matchRoute, routePath, safeDecode } from './routes.ts';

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
    assert.deepEqual(matchRoute('/writing/some-post/'), { page: 'post', slug: 'some-post' });
  });

  test('decodes the slug, and keeps it as is when it is not valid encoding', () => {
    assert.deepEqual(matchRoute('/writing/caf%C3%A9'), { page: 'post', slug: 'café' });
    assert.deepEqual(matchRoute('/writing/100%'), { page: 'post', slug: '100%' });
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
    assert.equal(routePath(matchRoute('/Writing/some-post/')), '/writing/some-post');
    assert.equal(routePath(matchRoute('/writing/a%2Fb')), '/writing/a%2Fb');
  });

  test('gives the 404 page no path', () => {
    assert.equal(routePath(matchRoute('/writing/a/b')), null);
    assert.equal(routePath(matchRoute('/missing')), null);
  });
});
