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

// The hero's two paragraphs under the name. The ask under them is
// ROLE_WANTED (contact.ts), shared with Contact and the posts. The proof
// ends on my own backend stack, right above the backend role I ask for.
// The production claim links to its write-up, and each stack links to
// the project built with it.
export const HERO: { lead: string; proof: (string | ProjectMention | PostMention)[] } = {
  lead: "I'm a software engineering intern at Truckstop, which makes software for freight carriers and brokers. I have a BS in computer science from Boise\u00a0State (December 2026).",
  proof: [
    "At Truckstop I work across the stack, from Salesforce and Kafka to the Angular UI. I learned .NET and Angular on the job, and I've ",
    { label: 'shipped a feature to production end to end', post: 'shipping-a-feature-end-to-end' },
    '. In my own projects I build backends in ',
    { label: 'Java with Spring\u00a0Boot and PostgreSQL', project: 'javadropbox' },
    ', and in ',
    { label: 'Go', project: 'goproxy' },
    '.',
  ],
};
