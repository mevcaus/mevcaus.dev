// Names for document titles. SITE_TITLE must match <title> in index.html.
export const SITE_NAME = 'Mevludin (Mev) Causevic';
export const SITE_TITLE = `${SITE_NAME} | Software Engineer`;

/** The title for any page but home: "Writing | Mevludin (Mev) Causevic". */
export function pageTitle(name: string): string {
  return `${name} | ${SITE_NAME}`;
}

// This site's own code. The repo is public.
export const SOURCE_URL = 'https://github.com/mevcaus/mevcaus.dev';
