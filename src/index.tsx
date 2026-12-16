import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import './styles/tokens.css';
import './index.css';
import './styles/controls.css';
import './styles/rail.css';
import './styles/log.css';
import './styles/section.css';
import App from './App';
import { NOT_FOUND_PATH, matchRoute } from './routes';

const container = document.getElementById('root')!;
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Prerendered pages (scripts/prerender.mjs) arrive with their HTML, so React
// takes it over. 404.html arrives at every unknown path, and React takes it
// over wherever the app shows the 404 page too. Where the app shows
// something else (/Writing, or an unknown post, which goes to /writing), it
// renders from scratch.
const served = container.dataset.path;
const { pathname } = window.location;
const canHydrate =
  served === pathname || (served === NOT_FOUND_PATH && matchRoute(pathname).page === 'notFound');

if (container.hasChildNodes() && canHydrate) {
  ReactDOM.hydrateRoot(container, app);
} else {
  container.replaceChildren();
  ReactDOM.createRoot(container).render(app);
}
