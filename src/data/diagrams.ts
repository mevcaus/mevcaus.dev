// A diagram is drawn like the Truckstop post's route: thin lines, open
// stops, and one filled dot. A decision fills the outcome that was chosen,
// the way a route fills the stop where it ends, and draws the path not
// taken dashed. The one diagram today is the load board fork, in the Work
// entry and the Truckstop post. A diagram is at most 288px wide, so it
// fits a 320px phone unscaled. Labels are 12px Plex Mono, one step under
// --fs-label, because 7.2px a character is what lets the longest labels
// fit that width. The coordinates below are planned around it, and
// scripts/check-diagrams.mjs (part of npm run lint) checks that they fit
// and don't overlap. Labels start at their x.

export interface DiagramLabel {
  x: number;
  y: number;
  text: string;
  /** Secondary text, drawn lighter. */
  note?: boolean;
}

export interface DiagramSpec {
  width: number;
  height: number;
  /** SVG path data for the lines. */
  lines: string[];
  /** A path that was weighed and not taken, drawn dashed. */
  dashed?: string[];
  stops: { x: number; y: number; filled?: boolean }[];
  labels: DiagramLabel[];
}

// Truckstop's load board decision. The straight path (hide them) is
// dashed because the team didn't take it; the detour is solid, ends on the
// filled dot, and says what happened in the past tense. Labels sit right
// of the two ends at x=100, so "fewer than 20 active loads" (the fact as
// Mev gave it) ends at 287.
export const LOAD_BOARD_DIAGRAM: DiagramSpec = {
  width: 288,
  height: 102,
  lines: ['M6 26 V76 H88'],
  dashed: ['M6 26 H88'],
  stops: [
    { x: 6, y: 26 },
    { x: 88, y: 26 },
    { x: 88, y: 76, filled: true },
  ],
  labels: [
    { x: 0, y: 12, text: 'loads with no contact method' },
    { x: 100, y: 30, text: 'hide them' },
    { x: 100, y: 46, text: 'join: about 200 ms slower', note: true },
    { x: 100, y: 80, text: 'kept showing them' },
    { x: 100, y: 96, text: 'fewer than 20 active loads', note: true },
  ],
};
