/**
 * A post heading's id, from its words: "What I don't love" is
 * "what-i-dont-love". It changes only when the words do, so a shared link
 * to a section keeps working while the prose around it changes.
 */
export function sectionId(title: string): string {
  return title
    .toLowerCase()
    .replace(/['\u2019]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
