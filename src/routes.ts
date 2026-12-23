// Every page the app can show, as data. App.tsx switches over this, so a
// new page here is a type error there until it has a case. routes.test.ts
// loads this file under `node --test`, which needs the .ts extension on
// runtime imports.

import { isPostSlug, type PostSlug } from './data/postIndex.ts';

export type Route =
  | { page: 'home' }
  | { page: 'resume' }
  | { page: 'writing' }
  | { page: 'post'; slug: PostSlug }
  | { page: 'notFound' };

/** Where the 404 page is prerendered (build/404.html). Cloudflare Pages
    serves that file at every path no other file matches. */
export const NOT_FOUND_PATH = '/404';

/**
 * A trailing slash and the case of the section don't matter, so /Writing/
 * still opens /writing. A post's slug is matched decoded and exactly, and
 * one that isn't a post is the 404 page, the same page (and status) the
 * server answers with, so a mistyped post address says what happened.
 */
export function matchRoute(pathname: string): Route {
  const path = pathname.replace(/\/+$/, '');
  const [first, second, ...rest] = path.split('/').slice(1);

  if (first === undefined) return { page: 'home' };
  if (rest.length > 0) return { page: 'notFound' };

  const section = first.toLowerCase();
  if (second === undefined) {
    if (section === 'resume') return { page: 'resume' };
    if (section === 'writing') return { page: 'writing' };
    return { page: 'notFound' };
  }

  const slug = safeDecode(second);
  if (section === 'writing' && isPostSlug(slug)) return { page: 'post', slug };
  return { page: 'notFound' };
}

/**
 * The path the app shows a route at, so /Writing/ is /writing. The 404 page
 * has no path of its own, so it's null.
 */
export function routePath(route: Route): string | null {
  switch (route.page) {
    case 'home':
      return '/';
    case 'resume':
      return '/resume';
    case 'writing':
      return '/writing';
    case 'post':
      return `/writing/${route.slug}`;
    case 'notFound':
      return null;
  }
}

/** Percent-decodes a path or segment ("/caf%C3%A9" to "/café"), or returns
    it as is when it isn't valid encoding ("/%E0"). */
export function safeDecode(path: string): string {
  try {
    return decodeURIComponent(path);
  } catch {
    return path;
  }
}
