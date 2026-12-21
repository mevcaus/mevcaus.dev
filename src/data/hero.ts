// The hero's text. site.test.ts imports this file under `node --test`,
// which needs the .ts extension on runtime imports, so keep.ts has one.

import { hold, keep } from '../utils/keep.ts';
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
  // "new grad" comes before "intern", so a recruiter skimming a phone doesn't
  // file me as still in school, and Truckstop is on the first two lines. Each
  // kept phrase is short enough to fit a 320px phone at 200% text.
  lead: `I'm a new grad and a software engineering intern at Truckstop, which makes software for freight carriers and brokers. ${keep('I have')} ${keep('a BS')} in ${keep('computer science')} from ${keep('Boise State')}, ${keep('December 2026')}.`,
  proof: [
    "At Truckstop I've ",
    { label: `shipped a feature to production ${keep('end to end')}`, post: 'shipping-a-feature-end-to-end' },
    ', from Salesforce and Kafka to the UI, learning .NET and Angular on the job. Outside work I build backends in ',
    { label: `Java with ${keep('Spring Boot')} and PostgreSQL`, project: 'javadropbox' },
    // "PostgreSQL, and in Go." stays together, so the proof never ends on
    // "and in Go." alone. The no-break space holds "Go" in every browser.
    hold(', and in\u00a0'),
    { label: 'Go', project: 'goproxy' },
    '.',
  ],
};
