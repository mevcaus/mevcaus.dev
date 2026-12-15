// Run with `npm test`. Node strips the types, so no build step is needed.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { splitCompounds } from './compounds.ts';

describe('splitCompounds', () => {
  test('keeps a hyphenated word whole', () => {
    assert.deepEqual(splitCompounds('a lock-free counter', 24), [
      { text: 'a ', whole: false },
      { text: 'lock-free', whole: true },
      { text: ' counter', whole: false },
    ]);
  });

  test('handles words at the edges and more than one hyphen', () => {
    assert.deepEqual(splitCompounds('one-on-one sessions, first-generation', 24), [
      { text: 'one-on-one', whole: true },
      { text: ' sessions, ', whole: false },
      { text: 'first-generation', whole: true },
    ]);
  });

  test('leaves prose without hyphenated words as one piece', () => {
    assert.deepEqual(splitCompounds('Fall 2024 to Spring 2026 - done.', 24), [
      { text: 'Fall 2024 to Spring 2026 - done.', whole: false },
    ]);
  });

  test('lets a word longer than the limit break', () => {
    assert.deepEqual(splitCompounds('see two-sources-of-truth-zero-reconciliation', 24), [
      { text: 'see ', whole: false },
      { text: 'two-sources-of-truth-zero-reconciliation', whole: false },
    ]);
  });

  test('counts accented letters as part of the word', () => {
    assert.deepEqual(splitCompounds('a naïve-looking fix', 24), [
      { text: 'a ', whole: false },
      { text: 'naïve-looking', whole: true },
      { text: ' fix', whole: false },
    ]);
  });

  test('returns nothing for empty prose', () => {
    assert.deepEqual(splitCompounds('', 24), []);
  });
});
