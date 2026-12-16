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

/** The resume and profiles, in the one order the hero and Contact both
    list them: the resume first, since every reader wants it, then GitHub,
    where the code behind the page is, then LinkedIn. */
export const PROFILE_LINKS = [
  { label: 'Resume (PDF)', href: RESUME_URL },
  { label: 'GitHub', href: GITHUB_URL },
  { label: 'LinkedIn', href: LINKEDIN_URL },
] as const;

// What I'm looking for, built from one phrase so every place that asks
// uses the same words. The meta descriptions in index.html, the link
// preview (scripts/og-image.html), and README.md word it differently;
// keep them in step. No-break spaces keep "early 2027" and "in the US"
// together.
const ROLE = 'new grad backend or full-stack role starting early\u00a02027';
const WHERE = 'anywhere\u00a0in\u00a0the\u00a0US';

/** The full sentence: Contact and the hiring ask under the post lists. */
export const LOOKING_FOR = `I'm looking for a ${ROLE}, ${WHERE}.`;

/** The role alone, beside the hero's "Looking for" label. */
export const ROLE_WANTED = `A ${ROLE}, ${WHERE}.`;

/** The short form, on a post's first screen beside its date (WritingPost),
    for someone who lands on a post from a shared link. */
export const OPEN_TO = `Looking for a ${ROLE}.`;
