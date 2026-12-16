// One place for how to reach Mev, so every section links the same way.
export const EMAIL = 'mev@mevcaus.dev';
/** A mailto link to Mev, with the subject line filled in if one is given. */
export const mailto = (subject?: string) =>
  subject ? `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}` : `mailto:${EMAIL}`;
export const RESUME_URL = '/resume.pdf';
const GITHUB = 'https://github.com';
export const GITHUB_URL = `${GITHUB}/mevcaus`;
/** A repo's page from its "owner/name" path. */
export const githubRepoUrl = (repo: string) => `${GITHUB}/${repo}`;
export const LINKEDIN_URL = 'https://www.linkedin.com/in/mevcaus';

// What I'm looking for, in the same words wherever the ask appears (OPEN_TO
// below is the same sentence without the place). The meta descriptions in
// index.html, the link preview (scripts/og-image.html), and README.md word
// it differently; keep them in step.
// No-break spaces keep "anywhere in the US" on one line.
export const LOOKING_FOR =
  "I'm looking for a new grad backend or full-stack role starting early 2027, anywhere\u00a0in\u00a0the\u00a0US.";

// The short form, on a post's first screen beside its date (WritingPost),
// for someone who lands on a post from a shared link. A no-break space keeps
// "early 2027" together.
export const OPEN_TO =
  'Looking for a new grad backend or full-stack role starting early\u00a02027.';
