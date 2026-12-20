import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { foldStops } from './routeFold.ts';
import { TRUCKSTOP_ROUTE } from '../data/truckstopRoute.ts';

// The even gaps on phones (RouteLine.css) slide each label along its row,
// so a longer label could slide its neighbor off its circle. This catches
// a route edit that would. The stop is 11px; 1ch is 0.6em of Plex Mono.
const STOP_PX = 11;
const LABEL_PX = [13, 12, 11];

describe('the folded route', () => {
  test('puts four stops in each row, the last on the left edge', () => {
    const folded = foldStops(TRUCKSTOP_ROUTE);
    assert.deepEqual(
      folded.map((s) => [s.back, s.x]),
      [0, 1, 2, 3, 3, 2, 1, 0].map((col, i) => [i >= 4, col / 3])
    );
  });

  for (const px of LABEL_PX) {
    test(`keeps every label over its own stop with ${px}px labels`, () => {
      const stop = STOP_PX / (0.6 * px);
      foldStops(TRUCKSTOP_ROUTE).forEach((s, i) => {
        const label = TRUCKSTOP_ROUTE[i].length;
        // The label's left edge, in ch from its stop's center.
        const left = s.before - s.x * (s.others + label) + stop * (s.x - 0.5);
        assert.ok(
          left <= 0 && left + label >= 0,
          `"${TRUCKSTOP_ROUTE[i]}" misses its stop (${left.toFixed(2)}ch)`
        );
      });
    });
  }
});
