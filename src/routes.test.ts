import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { matchRoute } from './routes.ts';

describe('matchRoute', () => {
  test('matches each page', () => {
    assert.deepEqual(matchRoute('/'), { page: 'home' });
    assert.deepEqual(matchRoute('/resume'), { page: 'resume' });
    assert.deepEqual(matchRoute('/writing'), { page: 'writing' });
    assert.deepEqual(matchRoute('/writing/one-field-eight-stops'), {
      page: 'post',
      slug: 'one-field-eight-stops',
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
