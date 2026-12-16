// Titles, dates, and descriptions for every post, newest first. Kept apart
// from the post bodies (posts.ts) so the home page can list the posts
// without loading them.

import type { ProjectId } from './projects';

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
  /** The month (YYYY-MM) of a later update. The lists and the post's top
      show "Updated <month>", and the post's update block (posts.ts) takes
      its heading from it, so they can't disagree. */
  updated?: `${number}-${number}`;
  /** The project (projects.ts) the post is about. If it has a public repo,
      the post links it at its end. */
  project?: ProjectId;
}

export const POST_INDEX = [
  {
    // Was "One Field, Eight Stops" at /writing/one-field-eight-stops until
    // Dec 16, 2026. public/_redirects sends the old path here.
    slug: 'shipping-a-feature-end-to-end',
    // No-break spaces keep "End to End" on one line wherever the title wraps.
    title: 'Shipping a Feature End\u00a0to\u00a0End at Truckstop',
    date: '2026-12-14',
    description:
      // The home page's Work entry tells the join with its numbers, so this
      // only names it. It's also the post's link preview, so it keeps the
      // proof ("shipped to production") up front.
      "The phone field I shipped to production, why every database got it before anything sent it, and the join we didn't\u00a0ship.",
  },
  {
    slug: 'two-sources-of-truth-zero-reconciliation',
    title: 'Two Sources of Truth, Zero Reconciliation',
    date: '2026-07-01',
    updated: '2026-12',
    description:
      'Files can land on disk with no database row. I weighed four designs and built one: the filesystem decides what exists, and PostgreSQL adds owners and history. Since December, the database\u00a0decides.',
    project: 'javadropbox',
  },
] as const satisfies readonly PostMeta[];

export type PostSlug = (typeof POST_INDEX)[number]['slug'];

/** A post's path and title, by slug, so a link elsewhere on the site can't
    name a post that was renamed or removed (that's a type error). */
export function postLink(slug: PostSlug): { href: string; title: string } {
  const post = POST_INDEX.find((meta) => meta.slug === slug);
  if (!post) throw new Error(`no post ${slug}`);
  return { href: `/writing/${slug}`, title: post.title };
}
