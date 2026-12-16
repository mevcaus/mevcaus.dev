import { GITHUB_URL } from './contact';
import type { LabeledParagraph } from './note';
import {
  ENCORE_DIAGRAM,
  GOPROXY_DIAGRAM,
  JAVADROPBOX_DIAGRAM,
  SUPPORT_ASSISTANT_DIAGRAM,
} from './diagrams';
import type { DiagramSpec } from './diagrams';
import type { SiteLink } from './link';

export interface FigureSource {
  src: string;
  /** Pixel width, for srcset. */
  width: number;
}

/** Part of the image for phones, where the whole image's text would be
    too small to read. Projects.tsx picks the screen width. */
export interface FigureCrop {
  src: string;
  /** The crop's size, so the page saves the right space for it. */
  width: number;
  height: number;
}

export interface Figure {
  /** Display sizes, smallest first. At least one. */
  sources: [FigureSource, ...FigureSource[]];
  narrow?: FigureCrop;
  /** The full size image, linked from the caption. */
  full: string;
  /**
   * Describes the whole image. One alt serves the crop too, which is only
   * how a phone fits it, with the rest one tap away.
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
  summary: string;
  /** How it's put together, drawn like the hero's route. */
  diagram: DiagramSpec;
  /** What I did and why, one per item. */
  decisions: string[];
  /** The honest gap, or what's changing. */
  next?: LabeledParagraph;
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
    summary:
      'Self-hosted file storage modeled on Dropbox: a Spring Boot REST API, PostgreSQL, and a React front end, with file versioning, signed share links, and an audit log.',
    diagram: JAVADROPBOX_DIAGRAM,
    decisions: [
      "I first made the filesystem the source of truth, so files copied in outside the app would show up on their own. I've since made PostgreSQL the list of what exists: the file tree is one query instead of one per file, and deleting a folder no longer leaves rows behind. The cost is that a file copied in outside the app waits for an admin to run an import.",
      'Storage can be the serving directory or S3, and on startup the app cleans up what a crash leaves behind.',
      "Every POST was failing with 403. I traced it to Spring Security's deferred CSRF token loading, which a JSON-only SPA never triggers. I turned off the deferred loading and added an Axios interceptor that sends the token in the `X-XSRF-TOKEN` header.",
      `It has ${JAVADROPBOX_TESTS} automated tests (JUnit 5, MockMvc, Vitest, Playwright) running in GitHub Actions, and every database test runs on real PostgreSQL 15 through Testcontainers.`,
    ],
    links: [
      ...(JAVADROPBOX_DEMO_UP ? [JAVADROPBOX_DEMO] : []),
      { label: 'Write-up: the first design, its gaps, and what replaced it', href: '/writing/two-sources-of-truth-zero-reconciliation' },
    ],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'S3', 'React'],
  },
  {
    id: 'support-assistant',
    name: 'Support assistant',
    source: { note: 'Internal tool at Boise State' },
    summary: 'A RAG assistant that answers help desk questions from past tickets and KB articles. About 20 coworkers use it.',
    diagram: SUPPORT_ASSISTANT_DIAGRAM,
    decisions: [
      'I exported 20,000+ ServiceNow tickets and wrote a Python script that uses regex to strip phone numbers, emails, and other personal info from every ticket before it goes into the vector store. To check it, I searched the scrubbed tickets for leftover addresses and phone numbers.',
      'I tested other LLMs and picked Claude\u00a0Sonnet\u00a05 for its mix of cost and quality. The assistant didn\'t need the biggest context window, because the whole KB is chunked for retrieval.',
      'I automated a weekly refresh: a ServiceNow scheduled job pulls the 100 most popular KB articles and updates the vector store through a REST API.',
    ],
    next: {
      label: "What I'd change",
      text: "The tickets were a one-time export, so newer tickets never reach it. Only the 100 most popular KB articles refresh. It also has no usage metrics, so I know roughly how many coworkers use it but not which answers helped.",
    },
    links: [],
    stack: ['Python', 'RAG', 'Claude Sonnet 5', 'ServiceNow', 'REST API'],
  },
  {
    id: 'encore',
    name: 'encore',
    // Non-breaking spaces keep "running since Sep. 2026" on one line, so the
    // 200px left column breaks after the comma.
    source: { note: 'Private repo, running\u00a0since\u00a0Sep.\u00a02026' },
    summary:
      'A Go service that watches about 300 Shopify listings and posts restocks and price drops to Discord, with one-tap cart links.',
    diagram: ENCORE_DIAGRAM,
    decisions: [
      "I poll every 30\u00a0seconds with jitter so encore doesn't spam the stores' servers or add traffic they don't need. I'd have made it event driven, but Shopify doesn't send me an event for these changes.",
      "Some variants don't track stock, so they always read as available. I alert on them with a warning instead of skipping them. Activity on a listing usually means something will happen soon, so the alert lets you watch that listing with one of encore's tools that checks every 15\u00a0seconds.",
      'I run it on a DigitalOcean droplet under a hardened systemd unit behind Caddy TLS, with Bash and PowerShell scripts for `go vet`, cross-compiling, health checks, and rollback.',
      'I added a 15-minute dead-man switch for failed polls and a `/health` endpoint that returns 503 when the service is degraded.',
    ],
    next: {
      label: "What I'm changing",
      text: "It was built for one Discord server. I'm rebuilding it as a self-serve product: you add the bot to your own server, pay, and set up tracking yourself. The rebuild also adds automated deploys and encrypted nightly off-site database backups through GitHub Actions.",
    },
    figure: {
      // A sample alert (scripts/encore-alert.html), sized by scripts/encore_alert.py.
      sources: [
        { src: '/encore-alert-560.webp', width: 560 },
        { src: '/encore-alert-1120.webp', width: 1120 },
      ],
      narrow: { src: '/encore-alert-phone.webp', width: 666, height: 135 },
      full: '/encore-alert.png',
      alt: 'A sample encore restock alert in Discord for a stand-in vinyl record: price $34.99, store store.example.com, stock preorder or backorder (stock not tracked), and three buttons: Add to cart (desktop), Open Shop app (phone), and Product page',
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
    summary:
      "A Layer 7 HTTP load balancer written with only Go's standard library. It routes with round robin or least connections and runs active health checks on the backends.",
    diagram: GOPROXY_DIAGRAM,
    decisions: [
      "I made the round robin index and the connection counts `sync/atomic` counters, since a mutex would be overkill for one counter. Each backend's alive flag sits behind a `sync.RWMutex`. The health checker writes it rarely and every request reads it, so reads don't block each other.",
      '26 tests run under `go test -race`, including one that hits the counters from 1,000 goroutines and checks the exact totals.',
    ],
    next: {
      label: "What I'd change",
      text: 'When a backend is down, round robin hands its whole share to the next one in line, so that backend gets double traffic. Picking only live backends would spread it evenly.',
    },
    links: [],
    stack: ['Go', 'standard library only'],
  },
];
