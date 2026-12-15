// Runs after `vite build`: renders the home page to HTML and puts it inside
// <div id="root"> in build/index.html, so the page shows before the JS loads
// (and without it). The browser then hydrates it (src/index.tsx).
//
// Only "/" is prerendered. build/index.html is also the fallback for every
// other route, and an inline script in index.html empties the root there.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

// React's production server build: no dev-only warnings, same markup.
process.env.NODE_ENV = 'production';

const page = resolve('build/index.html');
// Inside node_modules, so the bundle's bare imports (react, react-router-dom)
// resolve to the project's own packages.
const ssrDir = resolve('node_modules/.prerender');
const marker = '<div id="root"></div>';

await build({
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.tsx', outDir: ssrDir, emptyOutDir: true },
});

try {
  /** @type {{ render: (url: string) => string }} */
  const { render } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href);
  const html = await readFile(page, 'utf8');
  if (!html.includes(marker)) throw new Error(`${marker} not found in ${page}`);
  const app = render('/');
  // A function, so "$&" or "$1" in the page text is never read as a pattern.
  await writeFile(page, html.replace(marker, () => `<div id="root">${app}</div>`));
  console.log(`prerendered / into build/index.html (${(app.length / 1024).toFixed(1)} KB)`);
} finally {
  await rm(ssrDir, { recursive: true, force: true });
}
