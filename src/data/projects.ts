import { GITHUB_URL } from './contact';
import type { LabeledParagraph } from './note';
import type { SiteLink } from './link';
import { writeUpLink } from './postIndex';

export interface FigureSource {
  src: string;
  /** Pixel width, for srcset. */
  width: number;
}

/** The same image laid out for a phone, where the wide one's text would
    be too small to read. Projects.tsx picks the screen width. */
export interface NarrowImage {
  src: string;
  /** Its size at 2x, so the page saves the right space for it. */
  width: number;
  height: number;
}

export interface Figure {
  /** Display sizes, smallest first. At least one. */
  sources: [FigureSource, ...FigureSource[]];
  narrow?: NarrowImage;
  /** The full size image, linked from the caption. */
  full: string;
  /**
   * Describes the whole image. One alt serves the phone version too,
   * which shows the same thing laid out narrower.
   */
  alt: string;
  /** What it shows, in a few words, so the full size link names what it
      opens in a screen reader's list of links. */
  subject: string;
  caption: string;
  /** The full image's size, so the page saves the right space for it. */
  width: number;
  height: number;
  /** The image's own colors: its background fills the box while it loads,
      and if it fails the alt text shows in `text` on that background. */
  backdrop: { background: string; text: string };
}

/** Each project's anchor on the page, and how a post names its project. */
export type ProjectId = 'javadropbox' | 'goproxy' | 'support-assistant' | 'encore';

export interface Project {
  /** Anchor for links from elsewhere on the page. */
  id: ProjectId;
  name: string;
  /** True for a descriptive name ("Support assistant"), which reads
      lowercase mid-sentence. */
  lowercaseInProse?: boolean;
  /** Where the code lives: a public GitHub repo ("owner/name"), or a short note. */
  source: { repo: string } | { note: string };
  /** One number that backs the project up, as a short noun phrase, shown
      first in the left column, above the source. */
  proof: string;
  summary: string;
  /** The choice that shaped the project most, under a heading that names
      it. It comes before the other decisions, so a skimmer finds it first. */
  keyDecision: LabeledParagraph;
  /** The rest of what I did and why, one per item. Can be empty. */
  decisions: string[];
  /** What I'd change, what a decision gave up, or what's changing. */
  note?: LabeledParagraph;
  figure?: Figure;
  links: SiteLink[];
  stack: string[];
}

/** JavaDropbox's automated test count, also linked from the stack list
    (experience.ts), so the two can't drift apart. A longer count moves
    the 27ch in Work.css (the smoke test's parens check fails until it
    does). */
export const JAVADROPBOX_TESTS = '700+';

/** Set to true when the demo is live, to put its "Live demo" link first. */
const JAVADROPBOX_DEMO_UP: boolean = false;

const JAVADROPBOX_DEMO: SiteLink = { label: 'Live demo', href: 'https://javadropbox.mevcaus.dev' };

export const GITHUB_PROFILE: SiteLink = {
  label: 'More projects on GitHub',
  href: GITHUB_URL,
};

export const PROJECTS: Project[] = [
  {
    id: 'javadropbox',
    name: 'JavaDropbox',
    source: { repo: 'mevcaus/JavaDropbox' },
    proof: `${JAVADROPBOX_TESTS} tests`,
    summary:
      'Self-hosted file storage modeled on Dropbox: a Spring Boot REST API, PostgreSQL, and a React frontend, with file versioning, signed share links, and an audit log.',
    keyDecision: {
      label: 'Moving the source of truth',
      text: 'My first design made the filesystem the source of truth. Now PostgreSQL decides which files and folders exist. The file tree is one query instead of one per file, and deleting a folder removes the metadata and versions of everything inside it.',
    },
    decisions: [
      'Files live in a folder on the server or in S3, and on startup the app cleans up what a crash leaves behind.',
      "Every POST was failing with 403. I traced it to Spring Security's deferred CSRF token loading, which a JSON-only SPA never triggers. I turned off the deferred loading and added an Axios interceptor that sends the token in the `X-XSRF-TOKEN` header.",
      'The tests (JUnit 5, MockMvc, Vitest, Playwright) run in GitHub\u00a0Actions, and every database test runs on real PostgreSQL\u00a015 through Testcontainers.',
    ],
    note: {
      label: 'What I gave up',
      text: "Files copied into an account's folder outside the app used to show up on their own. Now they wait until an admin runs an import.",
    },
    links: [
      ...(JAVADROPBOX_DEMO_UP ? [JAVADROPBOX_DEMO] : []),
      writeUpLink('two-sources-of-truth-zero-reconciliation'),
    ],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'S3', 'React'],
  },
  {
    id: 'goproxy',
    name: 'GoProxy',
    source: { repo: 'mevcaus/goproxy' },
    proof: '1,000-goroutine race test',
    summary:
      "A Layer 7 HTTP load balancer written with only Go's standard library. It routes with round robin or least connections and runs active health checks on the backends.",
    keyDecision: {
      label: 'Sharing state across goroutines',
      text: "I used `sync/atomic` for the round robin index and each backend's connection count, since a mutex would be overkill for a single counter. Each backend's alive flag sits behind a `sync.RWMutex`. The health checker writes it rarely and every request reads it, so reads don't block each other. The tests run under `go test -race`, and one hits the counters from 1,000 goroutines and checks the exact totals.",
    },
    decisions: [],
    note: {
      label: "What I'd change",
      text: 'When a backend is down, round robin hands its whole share to the next one in line, which then gets double traffic. Picking only among live backends would spread it evenly.',
    },
    links: [],
    stack: ['Go (standard library only)'],
  },
  {
    id: 'support-assistant',
    name: 'Support assistant',
    lowercaseInProse: true,
    // Each fits one line of the 200px column and wraps once in the 160px
    // one on tablets, where "Boise State" stays together.
    source: { note: 'Internal, Boise\u00a0State' },
    proof: '20,000+ tickets indexed',
    summary: 'A RAG assistant that answers help desk questions from KB articles and past ServiceNow tickets.',
    keyDecision: {
      label: 'Scrubbing tickets before indexing',
      text: 'I exported the tickets and wrote a Python script that uses regex to strip phone numbers, emails, and other personal info from every ticket before it goes into the vector store. To check it, I searched the scrubbed tickets for leftover addresses and phone numbers.',
    },
    decisions: [
      'I tested other LLMs and picked Claude Sonnet\u00a05 for its mix of cost and quality. The assistant didn\'t need the biggest context window, because the whole KB is chunked for retrieval.',
      'I automated a weekly refresh: a ServiceNow scheduled job pulls the 100 most popular KB articles and updates the vector store through a REST API.',
    ],
    note: {
      label: "What I'd change",
      text: "The tickets were a one-time export, so newer tickets never reach it. Only the top KB articles refresh. It also has no usage metrics, so I can't tell which answers helped.",
    },
    links: [],
    stack: ['Python', 'RAG', 'Claude Sonnet 5', 'ServiceNow', 'REST API'],
  },
  {
    id: 'encore',
    name: 'encore',
    source: { note: 'Private repo' },
    proof: 'Running since Sep.\u00a02026',
    summary:
      'A Go service that watches about 300 Shopify listings and posts restocks and price drops to Discord, with one-tap cart links.',
    keyDecision: {
      label: 'Polling with jitter',
      text: "Shopify doesn't send me an event for restocks or price drops, so I poll instead, every 30\u00a0seconds with jitter so encore doesn't spam the stores' servers.",
    },
    decisions: [
      'I run it on a DigitalOcean droplet under a hardened systemd unit behind Caddy TLS, with Bash and PowerShell scripts for `go vet`, cross-compiling, health checks, and rollback.',
      'I added a 15-minute dead-man switch for failed polls and a `/health` endpoint that returns 503 when the service is degraded.',
      "Variants that don't track stock read as available even when the store has none, so checkout may still refuse. I\u00a0alert on them anyway, with the warning in the sample alert above, because activity on a listing usually means something is about to change. Anyone who gets the alert can then have encore check that listing every 15\u00a0seconds.",
    ],
    note: {
      label: "What I'm changing",
      text: "I built it for one Discord server. I'm rebuilding it to be self-serve, so you can add the bot to your own server, pay, and set up tracking yourself. I'm also adding automated deploys and encrypted nightly off-site database backups through GitHub\u00a0Actions.",
    },
    figure: {
      // A sample alert (scripts/encore-alert.html), sized by scripts/encore_alert.py.
      sources: [
        { src: '/encore-alert-668.webp', width: 668 },
        { src: '/encore-alert-1336.webp', width: 1336 },
      ],
      narrow: { src: '/encore-alert-phone.webp', width: 700, height: 890 },
      full: '/encore-alert.png',
      alt: "A sample encore restock alert in Discord for Radiohead's OK Computer on vinyl: price $34.99, store store.example.com, stock preorder or backorder (stock not tracked), a warning that the variant reads as available whether or not stock exists and checkout may still refuse, and three buttons: Add to cart (desktop), Open Shop app (phone), and Product page",
      subject: "encore's sample alert",
      caption: 'A sample alert with a made-up listing, price, and store.',
      width: 1336,
      height: 756,
      // Discord's dark theme, as in scripts/encore-alert.html.
      backdrop: { background: '#313338', text: '#dbdee1' },
    },
    links: [],
    stack: ['Go', 'DigitalOcean', 'Linux (systemd)', 'Caddy', 'Discord API'],
  },
];

/** The entry with this id. A ProjectId with no entry is a bug, so it throws
    (at build time, since every page is prerendered). */
export function projectById(id: ProjectId): Project {
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) throw new Error(`No project with id "${id}"`);
  return project;
}

/** The entry's name as it reads mid-sentence, so prose elsewhere on the
    page follows a rename here. */
export function nameInProse(id: ProjectId): string {
  const { name, lowercaseInProse } = projectById(id);
  return lowercaseInProse ? name.toLowerCase() : name;
}
