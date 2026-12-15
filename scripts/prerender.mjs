// Runs after `vite build`: renders each page in PAGES (src/entry-server.tsx)
// into its own HTML file under build/, so it shows before the JS loads (and
// without it). The browser then hydrates it (src/index.tsx).
//
// build/index.html (the home page) is also the fallback for any other route.
// The root carries data-path, and an inline script in index.html empties it
// when the path doesn't match, so the app renders that route from scratch.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { Writable } from 'node:stream';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

// React's production server build: no dev-only warnings, same markup. Set
// before react-dom/server is imported below.
process.env.NODE_ENV = 'production';

const SITE_URL = 'https://mevcaus.dev';
const out = resolve('build');
const manifestDir = resolve(out, '.vite');
// Inside node_modules, so the bundle's bare imports (react, react-router-dom)
// resolve to the project's own packages.
const ssrDir = resolve('node_modules/.prerender');
const ROOT = '<div id="root"></div>';

/** @typedef {{ url: string, file: string, title: string, description?: string, lazy?: string }} Page */
/** @typedef {Record<string, { file: string, css?: string[] }>} Manifest */

/** @param {string} text */
function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

/**
 * Replaces one tag's text. Fails loudly unless index.html has exactly one
 * match, so a missing or duplicated tag can't keep the home page's value.
 * @param {string} html @param {RegExp} pattern @param {string} value
 */
function replaceOnce(html, pattern, value) {
  const count = html.match(new RegExp(pattern, 'g'))?.length ?? 0;
  if (count !== 1) throw new Error(`${pattern} matched ${count} times in index.html`);
  // A function, so "$&" or "$1" in the value is never read as a pattern.
  return html.replace(pattern, (_, before, after) => before + escapeHtml(value) + after);
}

/** @param {string} html @param {string} key @param {string} value */
function setMeta(html, key, value) {
  const attr = key.startsWith('og:') ? 'property' : 'name';
  return replaceOnce(html, new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`), value);
}

/**
 * Renders to a string once every lazy route has loaded, so the HTML is the
 * full page, not a Suspense fallback.
 * @param {import('react').ReactElement} element
 * @returns {Promise<string>}
 */
async function renderPage(element) {
  const { renderToPipeableStream } = await import('react-dom/server');
  return new Promise((done, fail) => {
    /** @type {Buffer[]} */
    const chunks = [];
    const sink = new Writable({
      write(chunk, _encoding, next) {
        chunks.push(chunk);
        next();
      },
    });
    // Decode once at the end, so a character split across chunks survives.
    sink.on('finish', () => done(Buffer.concat(chunks).toString('utf8')));
    const { pipe } = renderToPipeableStream(element, {
      onAllReady: () => pipe(sink),
      onShellError: fail,
      onError: fail,
    });
  });
}

/** @param {string} template @param {Page} page @param {string} app @param {Manifest} manifest */
function pageHtml(template, page, app, manifest) {
  let html = replaceOnce(template, /(<title>)[^<]*(<\/title>)/, page.title);
  for (const key of ['og:title', 'twitter:title']) html = setMeta(html, key, page.title);
  html = setMeta(html, 'og:url', SITE_URL + (page.url === '/' ? '' : page.url));
  if (page.description) {
    for (const key of ['description', 'og:description', 'twitter:description']) {
      html = setMeta(html, key, page.description);
    }
  }
  if (page.lazy) {
    // Without these the page would paint unstyled until its chunk loads.
    const chunk = manifest[page.lazy];
    if (!chunk) throw new Error(`${page.lazy} is not in the Vite manifest`);
    const links = [
      ...(chunk.css ?? []).map((css) => `<link rel="stylesheet" href="/${css}">`),
      `<link rel="modulepreload" href="/${chunk.file}">`,
    ];
    html = html.replace('</head>', () => `${links.join('\n    ')}\n  </head>`);
  }
  if (!html.includes(ROOT)) throw new Error(`${ROOT} not found in index.html`);
  return html.replace(ROOT, () => `<div id="root" data-path="${page.url}">${app}</div>`);
}

await build({
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.tsx', outDir: ssrDir, emptyOutDir: true },
});

try {
  /** @type {{ app: (url: string) => import('react').ReactElement, PAGES: readonly Page[] }} */
  const { app, PAGES } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href);
  /** @type {Manifest} */
  const manifest = JSON.parse(await readFile(resolve(manifestDir, 'manifest.json'), 'utf8'));
  const template = await readFile(resolve(out, 'index.html'), 'utf8');

  for (const page of PAGES) {
    const file = resolve(out, page.file);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, pageHtml(template, page, await renderPage(app(page.url)), manifest));
    console.log(`prerendered ${page.url} into build/${page.file}`);
  }
} finally {
  await rm(ssrDir, { recursive: true, force: true });
  // The manifest is a build detail, not something to serve.
  await rm(manifestDir, { recursive: true, force: true });
}
