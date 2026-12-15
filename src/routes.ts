// Every page the app can show, as data. App.tsx switches over this, so a
// new page here is a type error there until it has a case.
export type Route =
  | { page: 'home' }
  | { page: 'resume' }
  | { page: 'writing' }
  | { page: 'post'; slug: string }
  | { page: 'notFound' };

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

  if (section === 'writing') return { page: 'post', slug: decode(second) };
  return { page: 'notFound' };
}

function decode(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}
