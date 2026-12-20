/** Where one stop sits when RouteLine folds its line into two rows. */
export interface FoldedStop {
  /** True for the bottom row, which runs right to left. */
  back: boolean;
  /** Its place across its row, 0 (left) to 1 (right). */
  x: number;
  /** Characters in the labels left of it in its row. */
  before: number;
  /** Characters in the rest of its row's labels. */
  others: number;
}

// The first half of the stops runs left to right, the rest comes back
// right to left, so the last stop lands on the left edge (an even number
// of stops). RouteLine.css spaces each row's labels evenly on phones from
// the character counts, since the labels are mono.
export function foldStops(stops: readonly string[]): FoldedStop[] {
  const perRow = Math.ceil(stops.length / 2);
  const rows = [stops.slice(0, perRow), stops.slice(perRow).reverse()];
  return stops.map((stop, i) => {
    const back = i >= perRow;
    const col = back ? 2 * perRow - 1 - i : i;
    const row = rows[back ? 1 : 0];
    return {
      back,
      x: col / (perRow - 1),
      before: row.slice(0, col).join('').length,
      others: row.join('').length - stop.length,
    };
  });
}
