// Run with `npm test`. Node strips the types, so no build step is needed.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { sectionId } from './sectionId.ts';

describe('sectionId', () => {
  test('lowercases the words and joins them with hyphens', () => {
    assert.equal(sectionId('What I ruled out'), 'what-i-ruled-out');
  });

  test('drops apostrophes instead of splitting the word at them', () => {
    assert.equal(sectionId("What I don't love"), 'what-i-dont-love');
    assert.equal(sectionId('The join we didn\u2019t ship'), 'the-join-we-didnt-ship');
  });

  test('turns punctuation into one hyphen and trims the ends', () => {
    assert.equal(sectionId('Add the field, then send it'), 'add-the-field-then-send-it');
    assert.equal(sectionId('  Why? '), 'why');
  });
});
