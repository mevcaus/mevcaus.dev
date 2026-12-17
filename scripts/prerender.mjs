// Runs after `vite build`: renders each page in PAGES (src/entry-server.tsx)
// into its own HTML file under build/, so it shows before the JS loads (and
// without it). The browser then hydrates it (src/index.tsx).
//
// build/404.html is the not found page, kept out of search. Cloudflare Pages
// serves it with status 404 at any path no file matches. The root carries
// data-path, and an inline script in index.html empties it when the path
// doesn't match, so the app renders that route from scratch. 404.html is
// the exception: it reads the same at any path, so it stays, and
// src/index.tsx hydrates it wherever the app shows the 404 page too.
import { createHash } from 'node:crypto';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

// React's production server build: no dev-only warnings, same markup. Set
// before react-dom/server.browser is imported below.
process.env.NODE_ENV = 'production';

const SITE_URL = 'https://mevcaus.dev';
const out = resolve('build');
const manifestDir = resolve(out, '.vite');
// Inside node_modules, so the bundle's bare imports (react, react-dom)
// resolve to the project's own packages.
const ssrDir = resolve('node_modules/.prerender');
const ROOT = '<div id="root"></div>';

// Mirrors the Page interface in src/entry-server.tsx, which this Node-only
// type check can't import (it's built for the browser).
/** @typedef {{ url: string, file: string, title: string, description?: string, type?: 'article', lazy?: string, noindex?: boolean, image?: { path: string, alt: string } }} Page */
/** @typedef {Record<string, { file: string, css?: string[], assets?: string[], imports?: string[], isEntry?: boolean }>} Manifest */

/** @param {string} text */
function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

/**
 * Fails loudly unless index.html has exactly one match, so a missing or
 * duplicated tag can't keep the home page's value.
 * @param {string} html @param {RegExp} pattern
 */
function expectOnce(html, pattern) {
  const count = html.match(new RegExp(pattern, 'g'))?.length ?? 0;
  if (count !== 1) throw new Error(`${pattern} matched ${count} times in index.html`);
}

/**
 * Replaces the text between a pattern's two groups, which must match once.
 * @param {string} html @param {RegExp} pattern @param {string} value
 */
function replaceOnce(html, pattern, value) {
  expectOnce(html, pattern);
  // A function, so "$&" or "$1" in the value is never read as a pattern.
  return html.replace(pattern, (_, before, after) => before + escapeHtml(value) + after);
}

/** @param {string} key */
function metaAttr(key) {
  return key.startsWith('og:') ? 'property' : 'name';
}

/** @param {string} html @param {string} key @param {string} value */
function setMeta(html, key, value) {
  return replaceOnce(html, new RegExp(`(<meta\\s+${metaAttr(key)}="${key}"\\s+content=")[^"]*(")`), value);
}

/** Removes one meta tag and the line it's on. @param {string} html @param {string} key */
function dropMeta(html, key) {
  const pattern = new RegExp(`\\n[ \\t]*<meta\\s+${metaAttr(key)}="${key}"\\s+content="[^"]*"\\s*/?>`);
  expectOnce(html, pattern);
  return html.replace(pattern, '');
}

/**
 * Renders to a string once every lazy route has loaded, so the HTML is the
 * full page, not a Suspense fallback.
 *
 * Uses the web streams renderer: React 18.3's Node one
 * (renderToPipeableStream) sends its whole 2 KB buffer when a multi-byte
 * character doesn't fit at the end, so its unwritten bytes ship as NULs.
 * @param {import('react').ReactElement} element
 * @returns {Promise<string>}
 */
async function renderPage(element) {
  const { renderToReadableStream } = await import('react-dom/server.browser');
  /** @type {unknown[]} */
  const errors = [];
  const stream = await renderToReadableStream(element, { onError: (error) => void errors.push(error) });
  await stream.allReady;
  // Decodes once at the end, so a character split across chunks survives.
  const html = await new Response(stream).text();
  if (errors.length > 0) throw errors[0];
  return html;
}

/**
 * A lazy page's chunk and every chunk it imports, minus the entry chunk the
 * page already loads, so CSS in a shared chunk is linked too.
 * @param {Manifest} manifest @param {string} key @param {Set<string>} seen
 * @returns {{ file: string, css?: string[] }[]}
 */
function chunksFor(manifest, key, seen = new Set()) {
  const chunk = manifest[key];
  if (!chunk) throw new Error(`${key} is not in the Vite manifest`);
  if (seen.has(key) || chunk.isEntry) return [];
  seen.add(key);
  return [chunk, ...(chunk.imports ?? []).flatMap((dep) => chunksFor(manifest, dep, seen))];
}

// The link preview every page without its own shows (index.html's alt
// text describes it).
const HOME_IMAGE = '/og-image.png';

/**
 * A link preview's address, with a hash of the PNG as its ?v=, so LinkedIn
 * and Slack fetch a card again whenever it changes. Fails the build if the
 * PNG is missing (scripts/og_image.py draws them).
 * @param {string} path
 */
async function imageUrl(path) {
  const png = await readFile(resolve(out, path.slice(1))).catch(() => {
    throw new Error(`${path} is missing: run python3 scripts/og_image.py`);
  });
  const hash = createHash('sha256').update(png).digest('hex').slice(0, 8);
  return `${SITE_URL}${path}?v=${hash}`;
}

const BODY_FONT = /\/ibm-plex-sans-latin-(400|600)-normal-[\w-]+\.woff2$/;

/**
 * The hashed Plex Sans 400 and 600 woff2 files the entry's CSS points at.
 * @param {Manifest} manifest @returns {string[]}
 */
function bodyFonts(manifest) {
  const fonts = (manifest['index.html']?.assets ?? []).filter((file) => BODY_FONT.test(file));
  if (fonts.length !== 2) throw new Error(`Expected 2 Plex Sans woff2 files, found ${fonts.length}`);
  return fonts;
}

/**
 * @param {string} template @param {Page} page @param {string} app
 * @param {Manifest} manifest @param {string} image the preview's address
 */
function pageHtml(template, page, app, manifest, image) {
  let html = replaceOnce(template, /(<title>)[^<]*(<\/title>)/, page.title);
  for (const key of ['og:title', 'twitter:title']) html = setMeta(html, key, page.title);
  for (const key of ['og:image', 'twitter:image']) html = setMeta(html, key, image);
  if (page.image) {
    for (const key of ['og:image:alt', 'twitter:image:alt']) html = setMeta(html, key, page.image.alt);
  }
  const url = SITE_URL + (page.url === '/' ? '' : page.url);
  html = page.noindex ? dropMeta(html, 'og:url') : setMeta(html, 'og:url', url);
  html = setMeta(html, 'og:type', page.type ?? 'website');
  if (page.description) {
    for (const key of ['description', 'og:description', 'twitter:description']) {
      html = setMeta(html, key, page.description);
    }
  }
  // One address per page, whatever query string or trailing slash it came by.
  // A page with no address of its own asks search engines to skip it instead.
  const headTags = page.noindex
    ? ['<meta name="robots" content="noindex">']
    : [`<link rel="canonical" href="${escapeHtml(url)}">`];
  // The body and heading fonts are only found once the CSS is parsed, so the
  // first screen could paint in a fallback font and then swap. Ask for them
  // up front. Mono (dates and labels) waits for the CSS: on a 1.6 Mbps link
  // with 150 ms latency, preloading it too moved first paint from about 844
  // to 904 ms, and its late swap shifts the layout by under 0.001 (CLS).
  for (const font of bodyFonts(manifest)) {
    headTags.push(`<link rel="preload" href="/${font}" as="font" type="font/woff2" crossorigin>`);
  }
  if (page.lazy) {
    // Without these the page would paint unstyled until its chunk loads.
    for (const chunk of chunksFor(manifest, page.lazy)) {
      for (const css of chunk.css ?? []) headTags.push(`<link rel="stylesheet" href="/${css}">`);
      headTags.push(`<link rel="modulepreload" href="/${chunk.file}">`);
    }
  }
  html = html.replace('</head>', () => `${headTags.join('\n    ')}\n  </head>`);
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
    const image = await imageUrl(page.image?.path ?? HOME_IMAGE);
    const html = await renderPage(app(page.url));
    if (html.includes('\0')) throw new Error(`${page.url} rendered with a NUL character`);
    await writeFile(file, pageHtml(template, page, html, manifest, image));
    console.log(`prerendered ${page.url} into build/${page.file}`);
  }
} finally {
  await rm(ssrDir, { recursive: true, force: true });
  // The manifest is a build detail, not something to serve.
  await rm(manifestDir, { recursive: true, force: true });
}
