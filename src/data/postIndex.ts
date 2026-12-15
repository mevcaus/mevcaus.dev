// Titles, dates, and descriptions for every post, newest first. Kept apart
// from the post bodies (posts.ts) so the home page can list the posts
// without loading them.

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: readonly string[];
}

export const POST_INDEX = [
  {
    slug: 'one-field-eight-stops',
    title: 'One Field, Eight Stops',
    date: '2026-12-14',
    description:
      'Shipping a phone field at Truckstop in .NET and Angular, which I learned on the job, and a join that would have cost the load board about 200\u00a0ms.',
    tags: ['dotnet', 'angular', 'kafka', 'graphql'],
  },
  {
    slug: 'two-sources-of-truth-zero-reconciliation',
    title: 'Two Sources of Truth, Zero Reconciliation',
    date: '2026-07-01',
    description:
      'How JavaDropbox handles file metadata when the filesystem and the database disagree.',
    tags: ['java', 'spring-boot', 'postgresql', 'system-design'],
  },
] as const satisfies readonly PostMeta[];

export type PostSlug = (typeof POST_INDEX)[number]['slug'];
