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

const container = document.getElementById('root')!;
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Prerendered pages (scripts/prerender.mjs) arrive with their HTML, so React
// takes it over. HTML served at another path (404.html at an unknown one)
// arrives with an empty root, so the app renders from scratch.
if (container.hasChildNodes()) {
  ReactDOM.hydrateRoot(container, app);
} else {
  ReactDOM.createRoot(container).render(app);
}
