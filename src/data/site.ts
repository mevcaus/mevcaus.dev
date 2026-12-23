import { keep } from '../utils/keep.ts';

// Names for document titles. The prerender writes SITE_TITLE into the home
// page, useDocumentTitle puts it back when you leave another page, and the
// smoke test checks that.
// Keep <title> in index.html the same for the dev server.
export const SITE_NAME = 'Mevludin (Mev) Causevic';

// The name the page shows: the hero, the header's mark (off the home page),
// the phone byline on posts and /writing, and the 404's home link.
export const NAME = 'Mev Causevic';

// The job I have now (contact.ts has the one I'm looking for), in
// /writing's intro. A no-break space keeps "at Truckstop" on one line.
// The hero, the Truckstop post, index.html, the link previews, and the
// README say it in their own sentences; site.test.ts checks they agree.
export const CURRENT_JOB = 'software engineering intern at\u00a0Truckstop';

// My degree, as a sentence. The hero's lead ends on it, and /writing's
// intro ends on it too, since "intern" alone there reads as still in
// school. Each kept phrase fits a 320px phone at 200% text. The link
// preview cards say it shorter (CARD_DEGREE, contact.ts).
export const DEGREE = `${keep('I have')} ${keep('a BS')} in ${keep('computer science')} from ${keep('Boise State')}, ${keep('December 2026')}.`;
export const SITE_TITLE = `${SITE_NAME} | Software Engineer`;

/** The title for any page but home: "Writing | Mevludin (Mev) Causevic". */
export function pageTitle(name: string): string {
  return `${name} | ${SITE_NAME}`;
}

// This site's own code. The repo is public.
export const SOURCE_URL = 'https://github.com/mevcaus/mevcaus.dev';
