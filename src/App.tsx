import React, { useEffect, useLayoutEffect, Suspense } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigationType,
} from 'react-router-dom';
import './App.css';
import { useTheme } from './hooks/useTheme';
import type { Theme } from './hooks/useTheme';
import { useHashScroll } from './hooks/useHashScroll';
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
  theme: Theme;
  toggleTheme: () => void;
  children: React.ReactNode;
}

// Every page gets the same header, main landmark, and footer.
function Page({ theme, toggleTheme, children }: PageProps) {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  // A new page starts at the top, unless the link points at a section.
  // Back and Forward (POP) leave the browser's own scroll restore alone.
  // Jump before paint: the page's smooth scrolling would glide otherwise.
  useLayoutEffect(() => {
    if (navigationType === 'POP' || window.location.hash) return;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, navigationType]);

  return (
    <>
      <SiteHeader theme={theme} toggleTheme={toggleTheme} />
      <main id="main">{children}</main>
      <Footer />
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

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Page theme={theme} toggleTheme={toggleTheme}>
              <HomePage />
            </Page>
          }
        />
        <Route path="/resume" element={<ResumeRedirect />} />
        <Route
          path="/writing"
          element={
            <Page theme={theme} toggleTheme={toggleTheme}>
              <Suspense fallback={null}>
                <WritingList />
              </Suspense>
            </Page>
          }
        />
        <Route
          path="/writing/:slug"
          element={
            <Page theme={theme} toggleTheme={toggleTheme}>
              <Suspense fallback={null}>
                <WritingPost />
              </Suspense>
            </Page>
          }
        />
        <Route
          path="*"
          element={
            <Page theme={theme} toggleTheme={toggleTheme}>
              <NotFound />
            </Page>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

