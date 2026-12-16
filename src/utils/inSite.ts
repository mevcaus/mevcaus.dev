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
