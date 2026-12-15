// Run with `npm test`. Node strips the types, so no build step is needed.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { stackList } from './stackList.ts';

describe('stackList', () => {
  test('joins items with a comma and keeps each one whole', () => {
    assert.equal(stackList(['Go', 'REST API', 'Claude Sonnet 5']), 'Go, REST\u00a0API, Claude\u00a0Sonnet\u00a05');
  });

  test('gives an empty string for no items', () => {
    assert.equal(stackList([]), '');
  });
});
