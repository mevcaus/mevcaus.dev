import type { SiteLink } from './link';
import { writeUpLink } from './postIndex';
import { JAVADROPBOX_TESTS, nameInProse } from './projects';
import { hold, keep } from '../utils/keep';
import type { LabeledParagraph } from './note';

/** A month as YYYY-MM, so it can go straight into <time dateTime>. */
export type Month = `${number}-${number}`;

export interface Job {
  org: string;
  role: string;
  start: Month;
  /** null while I still work there. */
  end: Month | null;
  paragraphs: (string | LabeledParagraph)[];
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
      `I shipped a new phone field on customer accounts to production. It took about ${keep('6 weeks')}, start to finish. I've also fixed bugs in the Angular frontend.`,
      {
        // Same heading as its section in the post (scripts/smoke.mjs checks).
        // Only the facts here; the post's section tells the reasoning in
        // its own words (scripts/smoke.mjs checks they don't copy).
        label: "The join we didn't ship",
        text: `On the load board, Truckstop's public product, the team wanted to hide loads that show no contact method. I wrote the SQL, but testing showed the extra join added about ${keep('200 ms')} to a page that loads in about ${keep('1,200 ms')}. Fewer than 20 active loads had the problem, ${hold('so we kept showing them.')}`,
      },
    ],
    link: writeUpLink('shipping-a-feature-end-to-end'),
    stack: ['Angular', 'TypeScript', 'C#', '.NET', 'Kafka', 'GraphQL', 'SQL', 'Salesforce'],
  },
  {
    org: 'Boise State University, OIT',
    role: 'Zone Support Analyst, IT Help Desk',
    start: '2025-02',
    end: '2026-12',
    paragraphs: [
      `I built our RAG ${nameInProse('support-assistant')} on my own in about a month. ${keep('About 20 coworkers')} use it.`,
    ],
    link: {
      href: '#support-assistant',
      label: `Projects: how I built the ${nameInProse('support-assistant')}`,
    },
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
  // Kept in pieces, so a line can still break inside the whole name or
  // range at very large text: before "University", and between "to" and
  // "Spring 2026" (Cycles 510 and 511).
  school: `${keep('Boise State')} University`,
  gpa: keep('3.79 major GPA'),
  end: '2026-12',
  paragraphs: [
    `Dean's List with ${keep('Highest Honors')} four straight terms, ${keep('Fall 2024 to')} ${keep('Spring 2026')}.`,
    `I started in economics, where a mentor got me into coding. I taught myself, went through ${keep('Hack Reactor')}, and then made computer science my major. I'm a first-generation college student.`,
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
    // The tools behind JavaDropbox's tests (JAVADROPBOX_TESTS, projects.ts).
    label: 'Testing',
    items: ['JUnit 5', 'MockMvc', 'Testcontainers', 'Vitest', 'Playwright'],
    proof: { href: '#javadropbox', label: `${JAVADROPBOX_TESTS} tests in JavaDropbox` },
  },
  {
    label: 'Infra and tools',
    items: ['Docker', 'GitHub Actions', 'Linux (systemd)', 'DigitalOcean', 'Git', 'Claude Code'],
  },
];
