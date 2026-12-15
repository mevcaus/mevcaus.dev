// Small structure diagrams for the projects, drawn like the hero's route:
// thin lines, open stops, and one filled dot for the part I built that
// makes the decision (where data splits, gets routed, or gets polled).
// Every diagram is at most 288px wide, so it fits a 320px phone unscaled.
// Labels are 12px Plex Mono, one step under --fs-label, because 7.2px a
// character is what lets the longest labels fit that width. The
// coordinates below are planned around it.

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
  /** What a screen reader hears instead of the drawing. */
  description: string;
  /** SVG path data for the lines. */
  lines: string[];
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

export const GOPROXY_DIAGRAM: DiagramSpec = {
  width: 280,
  height: 124,
  description:
    'A client sends requests to GoProxy, which spreads them across health checked backends by round robin or least connections.',
  lines: ['M6 48 H170', 'M130 16 V80', 'M130 16 H170', 'M130 80 H170'],
  stops: [
    { x: 6, y: 48 },
    { x: 130, y: 48, filled: true },
    { x: 170, y: 16 },
    { x: 170, y: 48 },
    { x: 170, y: 80 },
  ],
  labels: [
    { x: 0, y: 34, text: 'client' },
    { x: 120, y: 40, text: 'GoProxy', anchor: 'end' },
    { x: 182, y: 52, text: 'backends' },
    { x: 182, y: 68, text: 'health checks', note: true },
    { x: 142, y: 104, text: 'round robin or', note: true },
    { x: 142, y: 120, text: 'least connections', note: true },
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

export const SUPPORT_ASSISTANT_DIAGRAM: DiagramSpec = {
  width: 280,
  height: 96,
  description:
    'Past tickets go through a regex scrub before the index. The 100 most popular KB articles join the index every week. Answers come from the index.',
  lines: ['M6 26 H274', 'M150 70 H200 V26'],
  stops: [
    { x: 6, y: 26 },
    { x: 116, y: 26 },
    { x: 200, y: 26, filled: true },
    { x: 274, y: 26 },
    { x: 150, y: 70 },
  ],
  labels: [
    { x: 0, y: 12, text: '20,000+ tickets' },
    { x: 116, y: 46, text: 'regex scrub', anchor: 'middle' },
    { x: 200, y: 12, text: 'index', anchor: 'middle' },
    { x: 280, y: 46, text: 'answers', anchor: 'end' },
    { x: 138, y: 74, text: 'KB articles', anchor: 'end' },
    { x: 150, y: 90, text: 'top 100, weekly', note: true },
  ],
};
