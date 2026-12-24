// One place for how to reach me, so every section links the same way.
export const EMAIL = 'mev@mevcaus.dev';
export const MAILTO = `mailto:${EMAIL}`;
export const RESUME_URL = '/resume.pdf';
const GITHUB = 'https://github.com';
export const GITHUB_URL = `${GITHUB}/mevcaus`;
/** A repo's page from its "owner/name" path. */
export const githubRepoUrl = (repo: string) => `${GITHUB}/${repo}`;
export const LINKEDIN_URL = 'https://www.linkedin.com/in/mevcaus';

/** The resume and profiles, in the order the hero and Contact list them. */
export const PROFILE_LINKS = [
  { label: 'Resume (PDF)', href: RESUME_URL },
  { label: 'GitHub', href: GITHUB_URL },
  { label: 'LinkedIn', href: LINKEDIN_URL },
] as const;

// What I'm looking for. index.html's meta tags, the link preview
// (scripts/og-image.html), and README.md can't import it, so
// contact.test.ts checks they still say ROLE_PHRASE. The no-break spaces
// hold only short runs ("early 2027", "in the US"), so the phrase can
// still wrap, but never leaves "the US" alone on a line.
const ROLE = 'new grad backend or full-stack role starting early\u00a02027';
const WHERE = 'anywhere in\u00a0the\u00a0US';

/** The role and where, with no sentence around it. */
export const ROLE_PHRASE = `${ROLE}, ${WHERE}`;

/** Said wherever there's room for it (not the hero's ask, see below). */
export const WILL_MOVE = "I'm\u00a0open to\u00a0relocating.";

/** The full sentence: Contact, and the ask that ends the 404. It says I'd
    move, since "anywhere in the US" alone can read as remote only. The
    hero's ask has no room for it above the email on a phone held sideways. */
export const LOOKING_FOR = `I'm looking for a ${ROLE_PHRASE}. ${WILL_MOVE}`;

/** Beside the hero's "Looking for" label, so no verb. */
export const ROLE_WANTED = `A ${ROLE_PHRASE}.`;

/** The role, as a fragment, for the cards' lead and the notes on posts and /writing. */
export const OPEN_TO = `Looking for a ${ROLE_PHRASE}.`;

/** The note on /writing, which says I'd move (WILL_MOVE, as a fragment). */
export const OPEN_TO_RELOCATING = `${OPEN_TO} Open to\u00a0relocating.`;

/** The lead under each post's title on its link preview card
    (scripts/og_image.py) and in the card's alt text, and the note in each
    post's date column (OpenToNote), so someone who opens a shared post
    reads what its card said. Keep it matching the home card's lead
    (scripts/og-image.html). */
export const CARD_LEAD = `Software engineering intern at Truckstop. ${OPEN_TO}`;

/** The degree line under the lead on every link preview card
    (scripts/og_image.py) and in its alt text. index.html's alt types it
    out; linkPreview.test.ts checks it and each card's PNG match. */
export const CARD_DEGREE = 'BS in computer science, Boise State, Dec. 2026';
