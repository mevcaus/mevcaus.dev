import React, { useEffect, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import { useTheme } from './hooks/useTheme';
import type { Theme } from './hooks/useTheme';
import { useHashScroll } from './hooks/useHashScroll';
import SiteHeader from './components/SiteHeader';
import Hero from './sections/Hero';
import Work from './sections/Work';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import NotFound from './NotFound';

const WritingList = React.lazy(() => import('./sections/WritingList'));
const WritingPost = React.lazy(() => import('./sections/WritingPost'));

interface HomePageProps {
  theme: Theme;
  toggleTheme: () => void;
}

function HomePage({ theme, toggleTheme }: HomePageProps) {
  useHashScroll();

  return (
    <>
      <SiteHeader theme={theme} toggleTheme={toggleTheme} />
      <main id="main">
        <Hero />
        <Work />
        <Projects />
        <Contact />
      </main>
      <Footer />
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
          element={<HomePage theme={theme} toggleTheme={toggleTheme} />}
        />
        <Route path="/resume" element={<ResumeRedirect />} />
        <Route
          path="/writing"
          element={
            <Suspense fallback={<div className="loading-spinner"></div>}>
              <WritingList />
            </Suspense>
          }
        />
        <Route
          path="/writing/:slug"
          element={
            <Suspense fallback={<div className="loading-spinner"></div>}>
              <WritingPost />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

