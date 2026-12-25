/**
 * Whether a link opens a page of this site, so the router can show it
 * without a reload: a path like "/writing" or "/#contact". Other sites
 * ("//host", "https://"), mailto:, #anchors, and files like "/resume.pdf"
 * are plain links (the router would show a file's path as a missing page).
 */
export function isInSitePage(href: string): boolean {
  if (!href.startsWith('/') || href.startsWith('//')) return false;
  const path = href.split(/[?#]/, 1)[0];
  return !/\.[a-z0-9]+$/i.test(path);
}

/**
 * A link's address as a printed page shows it, one style for every link:
 * no "https://" or "www.", and this site's paths under its domain (the
 * home page is the bare domain). A #link points into the same printout,
 * so it has none.
 */
export function printedAddress(href: string): string {
  if (href.startsWith('#')) return '';
  if (href.startsWith('mailto:')) return href.slice('mailto:'.length).split('?', 1)[0];
  if (href === '/') return 'mevcaus.dev';
  if (href.startsWith('/') && !href.startsWith('//')) return `mevcaus.dev${href}`;
  return href.replace(/^https?:\/\/(www\.)?/, '');
}
