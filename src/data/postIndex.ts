// Titles, dates, and descriptions for every post, newest first. Kept apart
// from the post bodies (posts.ts) so the home page can list the posts
// without loading them. linkPreview.test.ts imports this file under
// `node --test`, which needs the .ts extension on runtime imports.

import { formatMonth } from '../utils/date.ts';
import { hold, keep } from '../utils/keep.ts';
import type { SiteLink } from './link';
import type { ProjectId } from './projects';

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
  /** One sentence for the home page's Writing list. The Work or Projects
      entry above it already tells the story and links here, so this says
      only what the post adds, where the description would repeat it. */
  homeLine: string;
  /** The meta and link preview description, when `description` (the list
      summary and the dek) would be cut in a search result before it says
      what's current. Keep it under about 160 characters. The "Read next"
      at the end of the post before it shows it too, since a reader there
      has no context. */
  preview?: string;
  /** The month (YYYY-MM) of a later update. The lists and the post's top
      show "Updated <month>", and the post's update block (posts.ts) takes
      its heading from it, so they can't disagree. */
  updated?: `${number}-${number}`;
  /** The project (projects.ts) the post is about. If it has a public repo,
      the post links it at its end. */
  project?: ProjectId;
  /** A question the post leaves open, as a line the closing ask
      (HiringAsk) adds, so it reads as a reason to write. */
  question?: string;
}

/** A month a post was updated in. */
export type UpdateMonth = NonNullable<PostMeta['updated']>;

/** The id of a post's update heading ("update-2026-12"), which the
    "Updated" link at the post's top points to. */
export function updateId(month: UpdateMonth): string {
  return `update-${month}`;
}

/** The update heading's words ("Update, December 2026"). */
export function updateTitle(month: UpdateMonth): string {
  return `Update, ${formatMonth(month, { long: true })}`;
}

export const POST_INDEX = [
  {
    slug: 'shipping-a-feature-end-to-end',
    // No-break spaces keep "End to End" on one line wherever the title wraps.
    title: `Shipping a Feature ${keep('End to End')} at Truckstop`,
    date: '2026-12-14',
    description:
      "How a phone field gets from Salesforce to the screen, why every database got it first, and the join we didn't ship.",
    homeLine: 'Why I made sure every database had the new field before anything sent it.',
    // The post's decision, in its own words ("a slower page for every
    // visitor"), as a tradeoff the reader can push on.
    question: 'You can also ask me when the join would be worth a slower page for every visitor.',
  },
  {
    slug: 'two-sources-of-truth-zero-reconciliation',
    // No-break spaces keep "Sources of Truth" on one line wherever the title wraps.
    title: `Two ${keep('Sources of Truth')}, Zero Reconciliation`,
    date: '2026-07-01',
    updated: '2026-12',
    description:
      `Files could land on disk with no database row. I ruled out four designs and built a fifth: the filesystem decided what existed, and PostgreSQL added owners and history. In ${keep('December 2026')} ${keep('I went')} a different way. Now the database decides.`,
    // "Earlier": the Projects entry says PostgreSQL decides now, so this
    // names the post's design as the one that was replaced.
    homeLine: "My earlier design, what I didn't love about it, and the four I ruled out.",
    // This file can't import the name from projects.ts (projects.ts reads
    // POST_INDEX as it loads), so a rename has to change this line too.
    preview:
      `Since ${keep('December 2026')}, JavaDropbox's database decides which files exist. I explain the earlier design, where the filesystem decided, and the four I ruled out.`,
    project: 'javadropbox',
    // The update ends on startup cleaning up after a crash without saying
    // what it removes, which is what an engineer who read that far asks
    // next. It names the app and when, so it reads on its own away from the
    // update. Contact asks the broader "why I moved" for readers who
    // haven't.
    question: `You can also ask me what the app cleans up when it restarts ${keep('after a crash')}.`,
  },
] as const satisfies readonly PostMeta[];

export type PostSlug = (typeof POST_INDEX)[number]['slug'];

/** Whether a path's slug is a post (routes.ts sends any other to the 404). */
export function isPostSlug(slug: string): slug is PostSlug {
  return POST_INDEX.some((meta) => meta.slug === slug);
}

/** Each post's entry by its slug. PostSlug is the list of POST_INDEX's
    slugs, so every one has an entry here and a lookup can't miss. */
const INDEX_BY_SLUG = Object.fromEntries(POST_INDEX.map((meta) => [meta.slug, meta])) as Record<
  PostSlug,
  PostMeta
>;

/** A post's path and title, by slug, so a link elsewhere on the site can't
    name a post that was renamed or removed (that's a type error). */
export function postLink(slug: PostSlug): { href: string; title: string } {
  return { href: `/writing/${slug}`, title: INDEX_BY_SLUG[slug].title };
}

/** A link to a post from the entry it's about. It names the post by its
    title, as the Writing list and "Read next" do, so a reader can tell it's
    one of the posts listed there and not another piece of writing. `about`
    says what the post covers when the entry above it has moved on (the
    JavaDropbox post explains a design the entry says was replaced). */
export function writeUpLink(slug: PostSlug, about?: string): SiteLink {
  const { href, title } = postLink(slug);
  if (!about) return { label: `Write-up: ${title}`, href };
  // After the longer lead, a phone line ended on the title's first word
  // ("...design: Two / Sources of Truth"), so it holds to the next run. A
  // `keep` phrase is one run, so the match is `[^ ]`, not `\S`, which stops
  // at its no-break spaces. A one-word title is left as it is. Only Projects
  // passes `about`, and it renders labels with InlineText, which reads the
  // hold.
  const held = title.replace(/^[^ ]+ [^ ]+/, (run) => hold(run));
  return { label: `Write-up on ${about}: ${held}`, href };
}
