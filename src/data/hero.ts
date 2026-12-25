// The hero's text. site.test.ts imports this file under `node --test`,
// which needs the .ts extension on runtime imports, so keep.ts has one.

import { hold, keep } from '../utils/keep.ts';
import { DEGREE } from './site.ts';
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
// ROLE_WANTED (contact.ts), shared with Contact and the posts.
export const HERO: {
  lead: string;
  proof: (string | ProjectMention | PostMention)[];
} = {
  lead: `I'm a new grad and a software engineering intern at Truckstop, which makes software for freight carriers and brokers. ${DEGREE}`,
  proof: [
    "At Truckstop I've ",
    { label: `shipped a feature to production ${keep('end to end')}`, post: 'shipping-a-feature-end-to-end' },
    // "I learned", not "learning": it's done, and the feature shipped in it.
    // A sentence of its own keeps the proof's line count at every width.
    ', from Salesforce and Kafka to the UI. I learned .NET and Angular on the job. Outside work I build backends in ',
    { label: `Java with ${keep('Spring Boot')} and PostgreSQL`, project: 'javadropbox' },
    // Keeps "and in Go." from sitting alone on the last line. The no-break
    // space keeps "Go" with it in every browser.
    hold(', and in\u00a0'),
    // encore, not GoProxy: it's the Go backend I run, which is what the
    // sentence claims.
    { label: 'Go', project: 'encore' },
    '.',
  ],
};
