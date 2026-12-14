/** A month as YYYY-MM, so it can go straight into <time dateTime>. */
export type Month = `${number}-${number}`;

export interface Job {
  org: string;
  role: string;
  start: Month;
  /** null while I still work there. */
  end: Month | null;
  paragraphs: string[];
  link?: { href: string; label: string };
  stack?: string[];
}

export const JOBS: Job[] = [
  {
    org: 'Truckstop',
    role: 'Software Engineering Intern',
    start: '2026-11',
    end: null,
    paragraphs: [
      'I shipped the phone field in the route above, end to end: copied in from Salesforce, published to Kafka by a producer, saved by a consumer, and read by Angular through GraphQL. I updated the SQL along the way.',
      'On the load board, Truckstop\'s public product, the team wanted to hide loads that show no contact method. I wrote the SQL, but testing showed the extra join made the page load about 200 ms slower. Fewer than 20 active loads had the problem, so the team decided to keep showing them. Not ideal for users, but not worth slowing the page for everyone.',
      'I\'ve also fixed bugs in the Angular frontend, and I\'ve had about 5 merge requests merged.',
    ],
    stack: ['Angular', 'TypeScript', 'C#', '.NET', 'Kafka', 'GraphQL', 'SQL', 'Salesforce'],
  },
  {
    org: 'Boise State University',
    role: 'IT Help Desk Technician',
    start: '2025-02',
    end: '2026-12',
    paragraphs: [
      'I built a support assistant for the help desk team, on my own, in about a month. About 20 coworkers use it.',
      'It answers questions from 20,000+ past ServiceNow tickets and KB articles. Before indexing, a Python script I wrote uses regex to strip phone numbers, emails, and other personal info from every ticket.',
    ],
    link: { href: '#support-assistant', label: 'More in Projects' },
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
  end: Month;
  note: string;
}

export const EDUCATION: Degree = {
  degree: 'BS in Computer Science',
  school: 'Boise State University',
  end: '2026-12',
  note: 'Dean\'s List with Highest Honors four straight terms, Fall 2024 to Spring 2026. 3.79 major GPA.',
};

export interface StackLine {
  label: string;
  items: string[];
}

export const STACK: StackLine[] = [
  {
    label: 'Languages',
    items: ['Java', 'C#', 'Go', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'C', 'Bash'],
  },
  {
    label: 'Backend',
    items: ['Spring Boot', '.NET', 'Node.js', 'Express', 'PostgreSQL', 'Kafka', 'GraphQL', 'JUnit 5', 'Testcontainers'],
  },
  {
    label: 'Frontend and infra',
    items: ['React', 'Angular', 'Playwright', 'Docker', 'GitHub Actions', 'Linux (systemd)', 'DigitalOcean', 'Git', 'Claude Code'],
  },
];
