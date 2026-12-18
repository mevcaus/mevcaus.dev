// Names for document titles. The prerender writes SITE_TITLE into the home
// page, useDocumentTitle puts it back when you leave another page, and the
// smoke test checks that.
// Keep <title> in index.html the same for the dev server.
export const SITE_NAME = 'Mevludin (Mev) Causevic';

// The name the page shows: the hero, the header's mark (off the home page),
// the phone byline on posts and /writing, and the 404's home link.
export const NAME = 'Mev Causevic';

// The job I have now (contact.ts has the one I'm looking for), in
// /writing's byline. No-break spaces keep "intern at Truckstop" on one line.
// The hero, the Truckstop post, index.html, the link previews, and the
// README say it in their own sentences; site.test.ts checks they agree.
export const CURRENT_JOB = 'software engineering intern\u00a0at\u00a0Truckstop';
export const SITE_TITLE = `${SITE_NAME} | Software Engineer`;

/** The title for any page but home: "Writing | Mevludin (Mev) Causevic". */
export function pageTitle(name: string): string {
  return `${name} | ${SITE_NAME}`;
}

// This site's own code. The repo is public.
export const SOURCE_URL = 'https://github.com/mevcaus/mevcaus.dev';
