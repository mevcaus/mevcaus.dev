// A diagram is drawn like the Truckstop post's route: thin lines, open
// stops, and one filled dot. A decision fills the outcome that was chosen,
// the way a route fills the stop where it ends, and draws the path not
// taken dashed. The one diagram today is the load board fork, in the
// Truckstop post. A diagram is at most 288px wide (at the default font
// size; Diagram.tsx grows it with the reader's), so it fits a 320px phone
// unscaled. Labels are 12px Plex Mono, one step under --fs-label's default
// 13px, because 7.2px a character is what lets the longest labels fit that
// width. The coordinates below are planned around it, and
// scripts/check-diagrams.mjs (part of npm run lint) checks that they fit
// and don't overlap. Labels start at their x.

export interface DiagramLabel {
  x: number;
  y: number;
  text: string;
  /** Inked like the post's route: a caption lighter, like the route's
      caption, and the chosen outcome darkest, like its last stop. Any
      other label, a cost or a count included, is the lines' ink. */
  ink?: 'caption' | 'chosen';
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
// filled dot, and says what happened in the past tense. The numbers under
// each path are the tradeoff, so they're never drawn lighter than the
// path's own label. Labels sit right
// of the two ends at x=100, so "fewer than 20 active loads" ends at 287.
// The top label's text ends about 12px above the first stop, the gap the
// post's route leaves between a label and its stop.
export const LOAD_BOARD_DIAGRAM: DiagramSpec = {
  width: 288,
  height: 108,
  lines: ['M6 32 V82 H88'],
  dashed: ['M6 32 H88'],
  stops: [
    { x: 6, y: 32 },
    { x: 88, y: 32 },
    { x: 88, y: 82, filled: true },
  ],
  labels: [
    { x: 0, y: 12, text: 'loads that show no contact method', ink: 'caption' },
    { x: 100, y: 36, text: 'hide them' },
    { x: 100, y: 52, text: 'join: about 200 ms slower' },
    { x: 100, y: 86, text: 'kept showing them', ink: 'chosen' },
    { x: 100, y: 102, text: 'fewer than 20 active loads' },
  ],
};
