import {
  createContext,
  startTransition,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { flushSync } from 'react-dom';
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';

// The few pieces of a router this site uses: the current path, how the
// browser got there, in-app links, and a redirect. README.md says why it
// isn't a library.

// POP is the first load and Back or Forward, where the browser restores the
// scroll position itself. PUSH is a link click, REPLACE a redirect or a link
// to the page you're on.
export type NavigationType = 'POP' | 'PUSH' | 'REPLACE';

interface Location {
  pathname: string;
  navigationType: NavigationType;
}

interface Router extends Location {
  navigate: (to: string, options?: { replace?: boolean }) => void;
}

const RouterContext = createContext<Router | null>(null);

function useRouter(): Router {
  const router = useContext(RouterContext);
  if (!router) throw new Error('Render this inside a BrowserRouter or StaticRouter.');
  return router;
}

export function usePathname(): string {
  return useRouter().pathname;
}

export function useNavigationType(): NavigationType {
  return useRouter().navigationType;
}

// The next location, from the address bar. Unchanged returns the same
// object, so an #anchor jump doesn't re-render every page.
function read(navigationType: NavigationType) {
  return (current: Location): Location => {
    const { pathname } = window.location;
    return current.pathname === pathname && current.navigationType === navigationType
      ? current
      : { pathname, navigationType };
  };
}

export function BrowserRouter({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState<Location>(() => ({
    pathname: window.location.pathname,
    navigationType: 'POP',
  }));

  // Back and Forward render before the event ends (flushSync), because the
  // browser restores the scroll position right after it, and a page that
  // isn't there yet is too short to scroll back to where the reader was.
  // Also fires for #anchor jumps on the home page, which keep the path.
  useEffect(() => {
    const onPopState = () => flushSync(() => setLocation(read('POP')));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // A click renders in a transition instead, so while a lazy page loads the
  // old one stays on screen (with App.tsx's one Suspense boundary).
  const navigate = useCallback((to: string, { replace = false } = {}) => {
    if (replace) window.history.replaceState(null, '', to);
    else window.history.pushState(null, '', to);
    startTransition(() => setLocation(read(replace ? 'REPLACE' : 'PUSH')));
  }, []);

  const router = useMemo(() => ({ ...location, navigate }), [location, navigate]);
  return <RouterContext.Provider value={router}>{children}</RouterContext.Provider>;
}

// For the build's prerender (src/entry-server.tsx): one fixed path, and
// nothing to navigate, since effects never run there.
export function StaticRouter({ pathname, children }: { pathname: string; children: ReactNode }) {
  const router = useMemo<Router>(
    () => ({ pathname, navigationType: 'POP', navigate: () => {} }),
    [pathname],
  );
  return <RouterContext.Provider value={router}>{children}</RouterContext.Provider>;
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  // A path inside the site, optionally with a #section: "/writing", "/#contact".
  to: string;
};

/**
 * A plain <a href> that the router opens without a reload. A click the
 * browser should handle itself (a new tab or window, a middle click, any
 * modifier key) is left to the browser.
 */
export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      (rest.target !== undefined && rest.target !== '_self')
    ) {
      return;
    }
    event.preventDefault();
    // A link to where you are replaces the entry, so Back doesn't need two clicks.
    const { pathname, search, hash } = window.location;
    const replace = to === pathname + search + hash;
    if (!replace) rememberLink(event.currentTarget);
    navigate(to, { replace });
  }

  return (
    <a {...rest} href={to} onClick={handleClick}>
      {children}
    </a>
  );
}

// The page's links with this href, in document order. The same page
// renders the same links, so an index here finds the link again later.
function linksTo(href: string): HTMLAnchorElement[] {
  return Array.from(document.querySelectorAll('a[href]')).filter(
    (a): a is HTMLAnchorElement => a.getAttribute('href') === href,
  );
}

interface LinkMemory {
  href: string;
  index: number;
  /** Where the page was scrolled when the link was clicked, until Back uses it. */
  scrollY?: number;
}

// Saved on the history entry being left, so Back can find the link again.
function rememberLink(link: HTMLAnchorElement) {
  const href = link.getAttribute('href') ?? '';
  const memory: LinkMemory = { href, index: linksTo(href).indexOf(link), scrollY: window.scrollY };
  window.history.replaceState({ ...(window.history.state as object | null), link: memory }, '');
}

function linkMemory(): LinkMemory | undefined {
  return (window.history.state as { link?: LinkMemory } | null)?.link;
}

/**
 * After Back or Forward, the link that was clicked to leave this entry, if
 * one was. The page has just re-rendered it.
 */
export function linkLeftFrom(): HTMLAnchorElement | null {
  const memory = linkMemory();
  return memory ? (linksTo(memory.href)[memory.index] ?? null) : null;
}

/**
 * After Back or Forward, where the page was scrolled when it was left by a
 * link. Read once: the entry then forgets it, so a later Back that the
 * browser restores correctly isn't sent to an old position.
 */
export function takeScrollLeftFrom(): number | null {
  const memory = linkMemory();
  if (memory?.scrollY === undefined) return null;
  const { scrollY, ...link } = memory;
  window.history.replaceState({ ...(window.history.state as object), link }, '');
  return scrollY;
}

export function Redirect({ to }: { to: string }) {
  const { navigate } = useRouter();
  useEffect(() => navigate(to, { replace: true }), [navigate, to]);
  return null;
}
