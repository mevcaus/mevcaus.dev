// Titles, dates, and descriptions for every post, newest first. Kept apart
// from the post bodies (posts.ts) so the home page can list the posts
// without loading them.

import type { ProjectId } from './projects';

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
  /** The project (projects.ts) the post is about. If it has a public repo,
      the post links it at its end. */
  project?: ProjectId;
}

export const POST_INDEX = [
  {
    slug: 'one-field-eight-stops',
    title: 'One Field, Eight Stops',
    date: '2026-12-14',
    description:
      "How a phone field I shipped at Truckstop gets from Salesforce through Kafka and GraphQL to Angular. And the join we didn't ship: it made the load board about 200\u00a0ms slower to hide fewer than 20 loads.",
  },
  {
    slug: 'two-sources-of-truth-zero-reconciliation',
    title: 'Two Sources of Truth, Zero Reconciliation',
    date: '2026-07-01',
    description:
      'Files can land on disk with no database row. I weighed four designs and built one: the filesystem decides what exists, and PostgreSQL adds owners and history. Since December, the database\u00a0decides.',
    project: 'javadropbox',
  },
] as const satisfies readonly PostMeta[];

export type PostSlug = (typeof POST_INDEX)[number]['slug'];
