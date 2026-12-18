// One place for how to reach me, so every section links the same way.
export const EMAIL = 'mev@mevcaus.dev';
export const MAILTO = `mailto:${EMAIL}`;
export const RESUME_URL = '/resume.pdf';
const GITHUB = 'https://github.com';
export const GITHUB_URL = `${GITHUB}/mevcaus`;
/** A repo's page from its "owner/name" path. */
export const githubRepoUrl = (repo: string) => `${GITHUB}/${repo}`;
export const LINKEDIN_URL = 'https://www.linkedin.com/in/mevcaus';

/** The resume and profiles, in the one order the hero and Contact both
    list them: the resume first, since every reader wants it, then GitHub,
    where the code behind the page is, then LinkedIn. */
export const PROFILE_LINKS = [
  { label: 'Resume (PDF)', href: RESUME_URL },
  { label: 'GitHub', href: GITHUB_URL },
  { label: 'LinkedIn', href: LINKEDIN_URL },
] as const;

// What I'm looking for, built from one phrase so every place that asks
// uses the same words. The meta tags in index.html, the link preview
// (scripts/og-image.html), and README.md can't import it, so
// contact.test.ts fails if one of them stops saying ROLE_PHRASE. No-break
// spaces keep "early 2027" and "the US" together, and nothing longer, so
// a line can still break inside the phrase instead of ending early.
const ROLE = 'new grad backend or full-stack role starting early\u00a02027';
const WHERE = 'anywhere in the\u00a0US';

/** The role and where, with no sentence around it. */
export const ROLE_PHRASE = `${ROLE}, ${WHERE}`;

/** The full sentence: Contact, and the ask that ends posts and /writing. */
export const LOOKING_FOR = `I'm looking for a ${ROLE_PHRASE}.`;

/** Beside the hero's "Looking for" label, so no verb. */
export const ROLE_WANTED = `A ${ROLE_PHRASE}.`;

/** On a post's first screen beside its date (WritingPost), and under
    /writing's byline on phones, for someone who lands from a shared link. */
export const OPEN_TO = `Looking for a ${ROLE_PHRASE}.`;

/** The lead on each post's link preview card, under its title (drawn by
    scripts/og_image.py), and in that card's alt text: the home card's
    lead (scripts/og-image.html), for a recruiter who only sees the card. */
export const CARD_LEAD = `Software engineering intern at Truckstop. ${OPEN_TO}`;
