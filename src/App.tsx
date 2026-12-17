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

/**
 * After a link opens a page, focus moves to the heading the reader lands
 * on: the page's h1, or the heading of the #section the link points at
 * (the same element useHashScroll scrolls to). A screen reader then
 * announces the new page, and Tab carries on from there instead of from
 * the top. It only focuses, so it never fights the scroll.
 */
function focusLanding(hash: string) {
  const landing = hashTarget(hash) ?? document.getElementById('main');
  const heading = landing?.querySelector('h1, h2, h3');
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

// Every page gets the same header, main landmark, and footer.
function Page({ home, children }: PageProps) {
  const pathname = usePathname();
  const navigationType = useNavigationType();
  const previous = useRef(pathname);

  // A new page starts at the top, unless the link points at a section.
  // Back and Forward (POP) leave the browser's own scroll restore alone.
  // Jump before paint: the page's smooth scrolling would glide otherwise.
  useLayoutEffect(() => {
    const left = previous.current;
    previous.current = pathname;
    const { hash } = window.location;
    if (navigationType === 'POP') {
      // The first load and #anchor jumps keep the path, and their focus.
      if (left !== pathname) focusReturn(hash);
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

