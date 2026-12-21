// The hero's text. No runtime imports: site.test.ts loads this file in
// Node, which can't resolve an import without its extension, so a piece
// that needs a helper (HeldText) is marked here and Hero.tsx applies it.

import type { PostSlug } from './postIndex';
import type { ProjectId } from './projects';

/** A phrase in the hero that links to the project entry showing it. */
export interface ProjectMention {
  label: string;
  project: ProjectId;
}

/** A claim in the hero that links to the post backing it up. */
export interface PostMention {
  label: string;
  post: PostSlug;
}

/** Text that holds the words on either side of it on one line. The hero
    renders it as a `hold()` run (utils/keep.ts), which lets go only with
    very large text on a phone. */
export interface HeldText {
  held: string;
}

// The hero's two paragraphs under the name. The ask under them is
// ROLE_WANTED (contact.ts), shared with Contact and the posts.
export const HERO: {
  lead: string;
  proof: (string | ProjectMention | PostMention | HeldText)[];
} = {
  lead: "I'm a software engineering intern at Truckstop, which makes software for freight carriers and brokers. I\u00a0graduated from Boise\u00a0State in December\u00a02026 with a\u00a0BS in computer science.",
  proof: [
    "At Truckstop I've ",
    { label: 'shipped a feature to production end\u00a0to\u00a0end', post: 'shipping-a-feature-end-to-end' },
    ', from Salesforce and Kafka to the UI, learning .NET and Angular on the job. Outside work I build backends in ',
    { label: 'Java with Spring\u00a0Boot and PostgreSQL', project: 'javadropbox' },
    // "PostgreSQL, and in Go." stays together, so the proof never ends on
    // "and in Go." alone. The no-break space holds "Go" in every browser.
    { held: ', and in\u00a0' },
    { label: 'Go', project: 'goproxy' },
    '.',
  ],
};
