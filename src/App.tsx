import React, { useEffect, Suspense } from 'react';
import { BrowserRouter, usePathname } from './router';
import { matchRoute } from './routes';
import type { Route } from './routes';
import { useHashScroll } from './hooks/useHashScroll';
import { usePageLanding } from './hooks/usePageLanding';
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

// Every page gets the same header, main landmark, and footer.
function Page({ home, children }: PageProps) {
  usePageLanding();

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

