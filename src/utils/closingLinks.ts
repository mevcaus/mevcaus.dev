import type { SiteLink } from '../data/link';

/**
 * The row of links that ends a project entry. "Code on GitHub" joins a
 * project's own links (after them, since the entry's top already links the
 * repo); it never makes a row of its own.
 */
export function closingLinks(own: readonly SiteLink[], repoUrl: string | null): SiteLink[] {
  if (own.length === 0 || repoUrl === null) return [...own];
  return [...own, { label: 'Code on GitHub', href: repoUrl }];
}
