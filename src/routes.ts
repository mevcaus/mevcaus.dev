// Every page the app can show, as data. App.tsx switches over this, so a
// new page here is a type error there until it has a case.
export type Route =
  | { page: 'home' }
  | { page: 'resume' }
  | { page: 'writing' }
  | { page: 'post'; slug: string }
  | { page: 'notFound' };

/** Where the 404 page is prerendered (build/404.html). Cloudflare Pages
    serves that file at every path no other file matches. */
export const NOT_FOUND_PATH = '/404';

/**
 * A trailing slash and the case of the section don't matter, so /Writing/
 * still opens /writing, and the slug arrives decoded. Whether the slug is a
 * real post is WritingPost's call (it sends unknown ones to /writing), so
 * this needs no post list.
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

  if (section === 'writing') return { page: 'post', slug: safeDecode(second) };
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
      return `/writing/${encodeURIComponent(route.slug)}`;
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
