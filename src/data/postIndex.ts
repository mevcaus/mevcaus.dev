// Titles, dates, and descriptions for every post, newest first. Kept apart
// from the post bodies (posts.ts) so the home page can list the posts
// without loading them.

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
  /** The id of the project (projects.ts) the post is about. If it has a
      public repo, the post links it at its end. */
  project?: string;
}

export const POST_INDEX = [
  {
    slug: 'one-field-eight-stops',
    title: 'One Field, Eight Stops',
    date: '2026-12-14',
    description:
      'How I shipped a phone field at Truckstop in .NET and Angular, which I learned on the job. And the join we didn\'t ship, because it would have cost the load board about 200\u00a0ms.',
  },
  {
    slug: 'two-sources-of-truth-zero-reconciliation',
    title: 'Two Sources of Truth, Zero Reconciliation',
    date: '2026-07-01',
    description:
      'How JavaDropbox handles file metadata when the filesystem and the database disagree.',
    project: 'javadropbox',
  },
] as const satisfies readonly PostMeta[];

export type PostSlug = (typeof POST_INDEX)[number]['slug'];
