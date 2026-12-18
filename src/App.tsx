import React, { useEffect, useLayoutEffect, useRef, Suspense } from 'react';
import { BrowserRouter, usePathname, useNavigationType, linkLeftFrom } from './router';
import { matchRoute } from './routes';
import type { Route } from './routes';
import { useHashScroll, hashTarget } from './hooks/useHashScroll';
import SiteHeader from './components/SiteHeader';
import Hero from './sections/Hero';
import Work from './sections/Work';
import Projects from './sections/Projects';
import Writing from './sections/Writing';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import NotFound from './NotFound';

const WritingList = React.lazy(() => import('./sections/WritingList'));
const WritingPost = React.lazy(() => import('./sections/WritingPost'));

interface PageProps {
  /** The home page's footer leaves the resume and LinkedIn to Contact. */
  home: boolean;
  children: React.ReactNode;
}

const HEADING = 'h1, h2, h3';
// A heading focusLanding focused, which keeps its tabindex until it blurs.
const LANDED = ':is(h1, h2, h3)[tabindex="-1"]';

/**
 * After a link opens a page or jumps within one, focus moves to the heading
 * the reader lands on: the page's h1, or the heading of the #section the
 * link points at (the same element useHashScroll scrolls to), or that
 * heading itself. A screen reader then announces it, and Tab carries on
 * from there instead of from the top. It only focuses, so it never fights
 * the scroll.
 */
function focusLanding(hash: string) {
  const landing = hashTarget(hash) ?? document.getElementById('main');
  const heading = landing?.matches(HEADING) ? landing : landing?.querySelector(HEADING);
  if (!(heading instanceof HTMLElement)) return;
  // Focusable for this one landing only, so a click on it later does nothing.
  heading.tabIndex = -1;
  heading.addEventListener('blur', () => heading.removeAttribute('tabindex'), { once: true });
  heading.focus({ preventScroll: true });
}

/**
 * After Back or Forward, focus goes back to the link the reader left this
 * page from, so a reader back from a post is on the link they opened it
 * with. When the page was left some other way (Back, Forward, or a plain
 * #anchor), or the link can't take focus, it goes where a link would land.
 */
function focusReturn(hash: string) {
  const link = linkLeftFrom();
  link?.focus({ preventScroll: true });
  if (!link || document.activeElement !== link) focusLanding(hash);
}

/**
 * A plain #link on the same page (the header's sections, the skip link, a
 * post's "Updated") is the browser's own jump, which scrolls and then
 * focuses the page itself: no ring for a keyboard user, and VoiceOver says
 * nothing. Once the jump is done, focus goes where a link from another page
 * would land. "#top" has no element; the browser's jump to the top is left
 * as it is.
 *
 * Back and Forward between #entries restore the scroll position but not
 * focus, so a heading focused here would stay focused off screen, and Tab
 * would jump to it. They let go of it instead, as the browser's jump does.
 */
function useSamePageLinkFocus() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      const hash = link?.getAttribute('href') ?? '';
      if (!hash.startsWith('#') || !hashTarget(hash)) return;
      requestAnimationFrame(() => focusLanding(hash));
    };
    const onPopState = () => {
      const active = document.activeElement;
      if (active instanceof HTMLElement && active.matches(LANDED)) active.blur();
    };
    document.addEventListener('click', onClick);
    window.addEventListener('popstate', onPopState);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('popstate', onPopState);
    };
  }, []);
}

// Every page gets the same header, main landmark, and footer.
function Page({ home, children }: PageProps) {
  const pathname = usePathname();
  const navigationType = useNavigationType();
  const previous = useRef(pathname);
  useSamePageLinkFocus();

  // A new page starts at the top, unless the link points at a section.
  // Back and Forward (POP) leave the browser's own scroll restore alone.
  // Before paint, so the old scroll position never shows.
  useLayoutEffect(() => {
    const left = previous.current;
    previous.current = pathname;
    const { hash } = window.location;
    if (navigationType === 'POP') {
      // The first load and #anchor jumps keep the path, and their focus.
      if (left !== pathname) {
        focusReturn(hash);
        // Back or Forward to an entry a #link made: Chromium then moves focus
        // to the page itself, in the same task. Put it back a frame later,
        // unless the reader has clicked somewhere meanwhile.
        if (hash) {
          const cancel = () => cancelAnimationFrame(frame);
          const frame = requestAnimationFrame(() => {
            window.removeEventListener('pointerdown', cancel, true);
            if (document.activeElement === document.body) focusReturn(hash);
          });
          window.addEventListener('pointerdown', cancel, { capture: true, once: true });
        }
      }
      return;
    }
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
    if (navigationType === 'PUSH') focusLanding(hash);
  }, [pathname, navigationType]);

  return (
    <>
      <SiteHeader />
      <main id="main">{children}</main>
      <Footer home={home} />
    </>
  );
}

function HomePage() {
  useHashScroll();

  return (
    <>
      <Hero />
      <Work />
      <Projects />
      <Writing />
      <Contact />
    </>
  );
}

// Cloudflare redirects /resume before the app loads (see public/_redirects).
// This covers the dev server and anything that still routes here client-side.
function ResumeRedirect() {
  useEffect(() => {
    window.location.replace('/resume.pdf');
  }, []);

  return null;
}

// A ReactElement, not a ReactNode: a Route with no case here returns
// undefined, which is then a type error.
function content(route: Exclude<Route, { page: 'resume' }>): React.ReactElement {
  switch (route.page) {
    case 'home':
      return <HomePage />;
    case 'writing':
      return <WritingList />;
    case 'post':
      return <WritingPost slug={route.slug} />;
    case 'notFound':
      return <NotFound />;
  }
}

// The pages without the router around them, so the build can prerender them
// with a StaticRouter (src/entry-server.tsx) and the browser can run them
// with a BrowserRouter.
export function AppRoutes() {
  const route = matchRoute(usePathname());
  if (route.page === 'resume') return <ResumeRedirect />;
  // One boundary for every page, so while a lazy page loads after a click
  // (a transition) the page you clicked from stays up. A boundary that
  // mounted with the new page would show its blank fallback instead.
  return (
    <Page home={route.page === 'home'}>
      <Suspense fallback={null}>{content(route)}</Suspense>
    </Page>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;

