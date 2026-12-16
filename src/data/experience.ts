import { LOAD_BOARD_DIAGRAM } from './diagrams';
import type { SiteLink } from './link';
import { writeUpLink } from './postIndex';
import { JAVADROPBOX_TESTS } from './projects';
import type { LabeledParagraph } from './note';
import type { DiagramSpec } from './diagrams';

/** A month as YYYY-MM, so it can go straight into <time dateTime>. */
export type Month = `${number}-${number}`;

/** A story in a job entry, with a drawing of it if it has one. */
export interface JobStory extends LabeledParagraph {
  /** Drawn under the paragraph, once the story has set it up. */
  diagram?: DiagramSpec;
}

export interface Job {
  org: string;
  role: string;
  start: Month;
  /** null while I still work there. */
  end: Month | null;
  paragraphs: (string | JobStory)[];
  link?: SiteLink;
  /** Left out when the link goes to a Projects entry that lists it. */
  stack?: string[];
}

export const JOBS: Job[] = [
  {
    org: 'Truckstop',
    role: 'Software Engineering Intern',
    start: '2026-11',
    end: null,
    paragraphs: [
      "The feature I shipped was a new phone field on customer accounts. It took about 6\u00a0weeks from when it was introduced to done. I've also fixed bugs in the Angular frontend and had about 5\u00a0merge requests merged.",
      {
        // Each story has the same heading as its section in the post
        // (scripts/smoke.mjs checks).
        label: 'Add the field, then send it',
        text: "I made sure every database had the field before anything sent it, because a transaction fails if it has a field the database doesn't expect. Writes that leave the field out still work, since the database defaults it to null.",
      },
      {
        label: "The join we didn't ship",
        diagram: LOAD_BOARD_DIAGRAM,
        text: "On the load board, Truckstop's public product, the team wanted to hide loads that show no contact method. I wrote the SQL, but testing showed the extra join added about 200\u00a0ms to a page that takes about 1,200\u00a0ms to load. Fewer than 20 active loads had the problem, so the team decided to keep showing them. Not ideal for users, but not worth slowing the page for everyone.",
      },
    ],
    link: writeUpLink('shipping-a-feature-end-to-end', "the phone field's path through every system"),
    stack: ['Angular', 'TypeScript', 'C#', '.NET', 'Kafka', 'GraphQL', 'SQL', 'Salesforce'],
  },
  {
    org: 'Boise State University',
    role: 'Zone Support Analyst, IT Help Desk',
    start: '2025-02',
    end: '2026-12',
    paragraphs: [
      'I built our RAG support assistant on my own in about a month. About 20 coworkers use it.',
    ],
    link: { href: '#support-assistant', label: 'How I built the support assistant' },
  },
  {
    org: 'Hack Reactor',
    role: 'Software Engineering Immersive Resident',
    start: '2024-05',
    end: '2024-09',
    paragraphs: [
      'I ran 10 to 15 one-on-one debugging sessions a day over Zoom for a cohort of 25 students: Node.js environment errors, code bugs, and Git issues. I taught them why each problem happened instead of fixing it for them, and answered questions in Slack.',
    ],
  },
];

export interface Degree {
  degree: string;
  school: string;
  gpa: string;
  end: Month;
  paragraphs: string[];
}

export const EDUCATION: Degree = {
  degree: 'BS in Computer Science',
  school: 'Boise State University',
  gpa: '3.79\u00a0major\u00a0GPA',
  end: '2026-12',
  paragraphs: [
    "Dean's List with Highest Honors four straight terms, Fall\u00a02024 to Spring\u00a02026.",
    "I started in economics, where a mentor got me into coding. I taught myself, went through Hack Reactor, and then made computer science my major. I'm a first-generation college student.",
  ],
};

export interface StackLine {
  label: string;
  items: string[];
  /** Where the page shows this line's tools in use, linked after them. */
  proof?: SiteLink;
}

export const STACK: StackLine[] = [
  {
    // Ordered by how much of the page shows each one in use, most first.
    label: 'Languages',
    items: ['Java', 'Go', 'SQL', 'C#', 'TypeScript', 'Python', 'Bash', 'JavaScript', 'C'],
  },
  {
    label: 'Backend',
    items: ['Spring Boot', '.NET', 'Node.js', 'Express', 'PostgreSQL', 'Kafka', 'GraphQL'],
  },
  {
    label: 'Frontend',
    items: ['React', 'Angular'],
  },
  {
    // The tools behind JavaDropbox's 700+ tests (projects.ts).
    label: 'Testing',
    items: ['JUnit 5', 'MockMvc', 'Testcontainers', 'Vitest', 'Playwright'],
    proof: { href: '#javadropbox', label: `${JAVADROPBOX_TESTS} tests in JavaDropbox` },
  },
  {
    label: 'Infra and tools',
    items: ['Docker', 'GitHub Actions', 'Linux (systemd)', 'DigitalOcean', 'Git', 'Claude Code'],
  },
];
