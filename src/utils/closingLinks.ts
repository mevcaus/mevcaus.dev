import type { SiteLink } from '../data/link';

/**
 * The row of links that ends a project entry: the project's own links, then
 * "Code on GitHub" when the code is public. The repo goes last because the
 * entry's top already links it by name; the closing link is for whoever
 * reads to the end and wants the code next. More than one project has it,
 * so screen readers also hear which project's code it is.
 */
export function closingLinks(
  own: readonly SiteLink[],
  repoUrl: string | null,
  project: string,
): SiteLink[] {
  if (repoUrl === null) return [...own];
  return [...own, { label: 'Code on GitHub', href: repoUrl, hiddenContext: ` for ${project}` }];
}
