// Small diagrams drawn like the hero's route: thin lines, open stops, and
// one filled dot. A project's structure fills its hub, the part where the
// drawing's paths split or meet (the API, the proxy, the poller, the
// index). A decision (the load board fork, after the projects) fills the
// outcome that was chosen, the way the hero route fills the stop where it
// ends, and draws the path not taken dashed. Every diagram is at most 288px wide, so it fits a 320px phone
// unscaled. Labels are 12px Plex Mono, one step under --fs-label, because
// 7.2px a character is what lets the longest labels fit that width. The
// coordinates below are planned around it, and scripts/check-diagrams.mjs
// (part of npm run lint) checks that they fit and don't overlap.

export interface DiagramLabel {
  x: number;
  y: number;
  text: string;
  anchor?: 'start' | 'middle' | 'end';
  /** Secondary text, drawn lighter. */
  note?: boolean;
}

export interface DiagramSpec {
  width: number;
  height: number;
  /**
   * What a screen reader hears instead of the drawing. Left out when the
   * text right after the drawing says the same, so it isn't heard twice;
   * the drawing is then hidden from screen readers.
   */
  description?: string;
  /** SVG path data for the lines. */
  lines: string[];
  /** A path that was weighed and not taken, drawn dashed. */
  dashed?: string[];
  stops: { x: number; y: number; filled?: boolean }[];
  labels: DiagramLabel[];
}

// Two ways in: uploads go through the API, but scp and a mounted drive
// write straight to the filesystem. That second path is why the
// filesystem is the source of truth for files.
export const JAVADROPBOX_DIAGRAM: DiagramSpec = {
  width: 288,
  height: 136,
  description:
    'An upload goes through the Spring Boot API to two places: the file bytes to the filesystem, the source of truth, and owners, versions, and audit history to PostgreSQL. Files added over scp or a mounted drive go straight to the filesystem, without the API.',
  lines: ['M6 26 H104 V66', 'M6 66 H104', 'M56 66 V110 H104'],
  stops: [
    { x: 6, y: 26 },
    { x: 6, y: 66 },
    { x: 56, y: 66, filled: true },
    { x: 104, y: 66 },
    { x: 104, y: 110 },
  ],
  labels: [
    { x: 0, y: 12, text: 'scp, mounted drive' },
    { x: 0, y: 90, text: 'upload' },
    { x: 56, y: 52, text: 'API', anchor: 'middle' },
    { x: 116, y: 70, text: 'filesystem' },
    { x: 116, y: 86, text: 'bytes, source of truth', note: true },
    { x: 116, y: 114, text: 'PostgreSQL' },
    { x: 116, y: 130, text: 'owners, versions, audit', note: true },
  ],
};

// The routing note sits under the hub it describes, right-aligned with
// GoProxy, on the same rows as the backends' labels.
export const GOPROXY_DIAGRAM: DiagramSpec = {
  width: 288,
  height: 90,
  description:
    'A client sends requests to GoProxy, which spreads them across health checked backends by round robin or least connections.',
  lines: ['M6 48 H178', 'M138 16 V80', 'M138 16 H178', 'M138 80 H178'],
  stops: [
    { x: 6, y: 48 },
    { x: 138, y: 48, filled: true },
    { x: 178, y: 16 },
    { x: 178, y: 48 },
    { x: 178, y: 80 },
  ],
  labels: [
    { x: 0, y: 34, text: 'client' },
    { x: 128, y: 34, text: 'GoProxy', anchor: 'end' },
    { x: 128, y: 68, text: 'round robin or', anchor: 'end', note: true },
    { x: 128, y: 84, text: 'least connections', anchor: 'end', note: true },
    { x: 190, y: 52, text: 'backends' },
    { x: 190, y: 68, text: 'health checks', note: true },
  ],
};

export const ENCORE_DIAGRAM: DiagramSpec = {
  width: 280,
  height: 90,
  description:
    'A Go poller checks Shopify listings every 30 seconds with jitter and posts alerts to Discord. A /health endpoint sits beside the poller.',
  lines: ['M6 26 H234', 'M120 26 V76'],
  stops: [
    { x: 6, y: 26 },
    { x: 120, y: 26, filled: true },
    { x: 234, y: 26 },
    { x: 120, y: 76 },
  ],
  labels: [
    { x: 0, y: 12, text: 'Shopify' },
    { x: 120, y: 12, text: 'poller', anchor: 'middle' },
    { x: 240, y: 12, text: 'Discord', anchor: 'end' },
    { x: 63, y: 46, text: 'every 30 s', anchor: 'middle', note: true },
    { x: 63, y: 62, text: 'with jitter', anchor: 'middle', note: true },
    { x: 177, y: 46, text: 'alerts', anchor: 'middle', note: true },
    { x: 132, y: 80, text: '/health' },
  ],
};

// Truckstop's load board decision. The straight path (hide them) is
// dashed because the team didn't take it; the detour is solid, ends on the
// filled dot, and says what happened in the past tense. Labels sit right
// of the two ends at x=100, so "fewer than 20 active loads" (the fact as
// Mev gave it) ends at 287. No description: in the Work entry and in the
// Truckstop post, the paragraphs under the drawing tell the same story.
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

// Two ways into the index, like JavaDropbox: KB articles weekly from the
// top, tickets through the scrub from the left. A question meets the index
// at the model, which writes the answer. The column sits at x=166 so
// "Claude Sonnet 5" fits. The tickets label hangs under its line (the scrub
// label is above it), so the question line sits 60px lower, far enough
// that the label reads as the tickets line's and not the question's.
export const SUPPORT_ASSISTANT_DIAGRAM: DiagramSpec = {
  width: 288,
  height: 176,
  description:
    'Past tickets go through a regex scrub before the index. The 100 most popular KB articles join the index every week. A question goes to Claude Sonnet 5, which answers from the index.',
  lines: ['M6 26 H166 V66', 'M6 66 H166', 'M166 66 V166', 'M6 126 H166'],
  stops: [
    { x: 6, y: 26 },
    { x: 6, y: 66 },
    { x: 86, y: 66 },
    { x: 166, y: 66, filled: true },
    { x: 6, y: 126 },
    { x: 166, y: 126 },
    { x: 166, y: 166 },
  ],
  labels: [
    { x: 0, y: 12, text: 'KB articles' },
    { x: 92, y: 12, text: 'top 100, weekly', note: true },
    { x: 86, y: 52, text: 'regex scrub', anchor: 'middle' },
    { x: 0, y: 90, text: '20,000+ tickets' },
    { x: 0, y: 150, text: 'question' },
    { x: 178, y: 70, text: 'index' },
    { x: 178, y: 130, text: 'Claude Sonnet 5' },
    { x: 178, y: 170, text: 'answers' },
  ],
};
