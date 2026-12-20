// Run with `npm test`. Node strips the types, so no build step is needed.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { keep, stackList } from './keep.ts';

describe('keep', () => {
  test('turns every space into a no-break space', () => {
    assert.equal(keep('about 200 ms'), 'about\u00a0200\u00a0ms');
  });

  test('leaves a phrase with no spaces as it is', () => {
    assert.equal(keep('1,200'), '1,200');
  });
});

describe('stackList', () => {
  test('joins items with a comma and keeps each one whole', () => {
    assert.equal(stackList(['Go', 'REST API', 'Claude Sonnet 5']), 'Go, REST\u00a0API, Claude\u00a0Sonnet\u00a05');
  });

  test('gives an empty string for no items', () => {
    assert.equal(stackList([]), '');
  });
});
