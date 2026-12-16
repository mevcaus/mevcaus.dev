import { GITHUB_URL } from './contact';
import type { LabeledParagraph } from './note';
import type { SiteLink } from './link';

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
  caption: string;
  /** The full image's size, so the page saves the right space for it. */
  width: number;
  height: number;
}

/** Each project's anchor on the page, and how a post names its project. */
export type ProjectId = 'javadropbox' | 'support-assistant' | 'encore' | 'goproxy';

export interface Project {
  /** Anchor for links from elsewhere on the page. */
  id: ProjectId;
  name: string;
  /** Where the code lives: a public GitHub repo ("owner/name"), or a short note. */
  source: { repo: string } | { note: string };
  /** One number that backs the project up, as a short noun phrase. It sits
      under the source, so the left column compares the projects the way
      Work's dates compare jobs. */
  proof: string;
  summary: string;
  /** What I did and why, one per item. */
  decisions: string[];
  /** What I'd change, what a decision gave up, or what's changing. */
  note?: LabeledParagraph;
  figure?: Figure;
  links: SiteLink[];
  stack: string[];
}

/** JavaDropbox's automated test count, also linked from the stack list
    (experience.ts), so the two can't drift apart. */
export const JAVADROPBOX_TESTS = '700+';

/**
 * JavaDropbox's public demo is down for now, so the entry doesn't link it.
 * When it's back up, set this to true and the entry's links lead with
 * "Live demo".
 */
const JAVADROPBOX_DEMO_UP: boolean = false;

const JAVADROPBOX_DEMO: SiteLink = { label: 'Live demo', href: 'https://javadropbox.mevcaus.dev' };

export const GITHUB_PROFILE: SiteLink = {
  label: "More on GitHub, including this site's code",
  href: GITHUB_URL,
};

export const PROJECTS: Project[] = [
  {
    id: 'javadropbox',
    name: 'JavaDropbox',
    source: { repo: 'mevcaus/JavaDropbox' },
    proof: `${JAVADROPBOX_TESTS} tests`,
    summary:
      'Self-hosted file storage modeled on Dropbox: a Spring Boot REST API, PostgreSQL, and a React front end, with file versioning, signed share links, and an audit log.',
    decisions: [
      "I first made the filesystem the source of truth, so files copied in outside the app would show up on their own. I've since moved the source of truth to PostgreSQL: the file tree is one query instead of one per file, and deleting a folder no longer leaves rows behind.",
      'Storage can be the serving directory or S3, and on startup the app cleans up what a crash leaves behind.',
      "Every POST was failing with 403. I traced it to Spring Security's deferred CSRF token loading, which a JSON-only SPA never triggers. I turned off the deferred loading and added an Axios interceptor that sends the token in the `X-XSRF-TOKEN` header.",
      'The tests (JUnit 5, MockMvc, Vitest, Playwright) run in GitHub Actions, and every database test runs on real PostgreSQL 15 through Testcontainers.',
    ],
    note: {
      label: 'What I gave up',
      text: "With the database deciding what exists, a file copied into an account's folder outside the app no longer shows up on its own. It waits until an admin runs an import.",
    },
    links: [
      ...(JAVADROPBOX_DEMO_UP ? [JAVADROPBOX_DEMO] : []),
      { label: 'Write-up: the first design, its gaps, and what replaced it', href: '/writing/two-sources-of-truth-zero-reconciliation' },
    ],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'S3', 'React'],
  },
  {
    id: 'support-assistant',
    name: 'Support assistant',
    // Short enough for one line of the 200px column.
    source: { note: 'Internal, Boise State' },
    proof: 'About 20 users',
    summary: 'A RAG assistant that answers help desk questions from past tickets and KB articles.',
    decisions: [
      'I exported 20,000+ ServiceNow tickets and wrote a Python script that uses regex to strip phone numbers, emails, and other personal info from every ticket before it goes into the vector store. To check it, I searched the scrubbed tickets for leftover addresses and phone numbers.',
      'I tested other LLMs and picked Claude\u00a0Sonnet\u00a05 for its mix of cost and quality. The assistant didn\'t need the biggest context window, because the whole KB is chunked for retrieval.',
      'I automated a weekly refresh: a ServiceNow scheduled job pulls the 100 most popular KB articles and updates the vector store through a REST API.',
    ],
    note: {
      label: "What I'd change",
      text: "The tickets were a one-time export, so newer tickets never reach it. Only the top KB articles refresh. It also has no usage metrics, so I know roughly how many coworkers use it but not which answers helped.",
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
    decisions: [
      "Shopify doesn't send me an event for these changes, so I poll instead, every 30\u00a0seconds with jitter so encore doesn't spam the stores' servers.",
      'I run it on a DigitalOcean droplet under a hardened systemd unit behind Caddy TLS, with Bash and PowerShell scripts for `go vet`, cross-compiling, health checks, and rollback.',
      'I added a 15-minute dead-man switch for failed polls and a `/health` endpoint that returns 503 when the service is degraded.',
      "Variants that don't track stock always read as available. I alert on them with a warning instead of skipping them. Activity on a listing usually means something will happen soon, so the alert lets you watch the listing more closely with one of encore's tools that check every 15\u00a0seconds.",
    ],
    note: {
      label: "What I'm changing",
      text: "It was built for one Discord server. I'm rebuilding it as a self-serve product: you add the bot to your own server, pay, and set up tracking yourself. The rebuild also adds automated deploys and encrypted nightly off-site database backups through GitHub Actions.",
    },
    figure: {
      // A sample alert (scripts/encore-alert.html), sized by scripts/encore_alert.py.
      sources: [
        { src: '/encore-alert-560.webp', width: 560 },
        { src: '/encore-alert-1120.webp', width: 1120 },
      ],
      narrow: { src: '/encore-alert-phone.webp', width: 700, height: 890 },
      full: '/encore-alert.png',
      alt: 'A sample encore restock alert in Discord for a stand-in vinyl record: price $34.99, store store.example.com, stock preorder or backorder (stock not tracked), a note that checkout may still refuse, and three buttons: Add to cart (desktop), Open Shop app (phone), and Product page',
      caption: 'A sample alert with a made-up listing, price, and store.',
      width: 1336,
      height: 756,
    },
    links: [],
    stack: ['Go', 'DigitalOcean', 'Linux (systemd)', 'Caddy', 'Discord API'],
  },
  {
    id: 'goproxy',
    name: 'GoProxy',
    source: { repo: 'mevcaus/goproxy' },
    proof: '26 tests',
    summary:
      "A Layer 7 HTTP load balancer written with only Go's standard library. It routes with round robin or least connections and runs active health checks on the backends.",
    decisions: [
      "I made the round robin index and the connection counts `sync/atomic` counters, since a mutex would be overkill for one counter. Each backend's alive flag sits behind a `sync.RWMutex`. The health checker writes it rarely and every request reads it, so reads don't block each other.",
      'The tests run under `go test -race`, and one hits the counters from 1,000 goroutines and checks the exact totals.',
    ],
    note: {
      label: "What I'd change",
      text: 'When a backend is down, round robin hands its whole share to the next one in line, so that backend gets double traffic. Picking only live backends would spread it evenly.',
    },
    links: [],
    stack: ['Go', 'standard library only'],
  },
];
