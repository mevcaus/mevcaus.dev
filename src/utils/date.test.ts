// Run with `npm test`. Node's own test runner loads this file as is (Node 22
// strips the types), so the tests need no packages and no build step.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { formatDate, formatMonth } from './date.ts';

describe('formatDate', () => {
  const good: [string, string][] = [
    ['2026-12-14', 'Dec. 14, 2026'],
    ['2026-07-01', 'July 1, 2026'],
    ['2026-05-09', 'May 9, 2026'],
    ['2026-01-31', 'Jan. 31, 2026'],
    ['2024-02-29', 'Feb. 29, 2024'],
  ];
  for (const [input, expected] of good) {
    test(`${input} is ${expected}`, () => {
      assert.equal(formatDate(input), expected);
    });
  }

  // Each of these would otherwise ship as a wrong or invalid <time dateTime>.
  const bad = [
    '2026-02-29', // not a leap year
    '2100-02-29', // divisible by 100, so not a leap year either
    '2026-04-31',
    '2026-12-32',
    '2026-12-00',
    '2026-13-01',
    '2026-00-10',
    '2026-1-05',
    '2026-12',
    '2026-12-14T09:00',
    ' 2026-12-14',
    'Dec. 14, 2026',
    '',
  ];
  for (const input of bad) {
    test(`${JSON.stringify(input)} throws`, () => {
      assert.throws(() => formatDate(input), { message: `Not a YYYY-MM-DD date: ${input}` });
    });
  }
});

describe('formatMonth', () => {
  const good: [string, string][] = [
    ['2026-11', 'Nov. 2026'],
    ['2026-06', 'June 2026'],
    ['2025-02', 'Feb. 2025'],
    ['2024-05', 'May 2024'],
    ['2024-09', 'Sep. 2024'],
  ];
  for (const [input, expected] of good) {
    test(`${input} is ${expected}`, () => {
      assert.equal(formatMonth(input), expected);
    });
  }

  const long: [string, string][] = [
    ['2026-12', 'December 2026'],
    ['2026-01', 'January 2026'],
    ['2026-05', 'May 2026'],
  ];
  for (const [input, expected] of long) {
    test(`${input} is ${expected} with long`, () => {
      assert.equal(formatMonth(input, { long: true }), expected);
    });
  }

  const bad = ['2026-00', '2026-13', '2026-1', '2026-11-01', 'Nov. 2026', ''];
  for (const input of bad) {
    test(`${JSON.stringify(input)} throws`, () => {
      assert.throws(() => formatMonth(input), { message: `Not a YYYY-MM month: ${input}` });
      assert.throws(() => formatMonth(input, { long: true }), { message: `Not a YYYY-MM month: ${input}` });
    });
  }
});
