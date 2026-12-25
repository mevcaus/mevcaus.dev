// Loads the built site in Chromium and checks what a unit test can't:
// rendering with and without JS, navigation and focus, accessibility,
// layout from 280 to 1440px, the contact controls, and link previews. The
// README's "Checks" section sums them up.
//
//   npm run build && npm run smoke
//
// Needs Playwright's Chromium (`npx playwright install chromium` once). Not
// part of `npm run build`, so Cloudflare Pages never needs a browser.
// Type checked with DOM types by tsconfig.smoke.json, since the functions
// passed to evaluate and waitForFunction run in the page.
// Exits 1 and lists what failed if any check fails.

import { createServer } from 'node:http';
import { readFile, readdir, stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
// Node runs .ts directly (type stripping). contact.ts imports nothing, and
// postIndex.ts and site.ts import other .ts files by their full names.
import { EMAIL, ROLE_PHRASE } from '../src/data/contact.ts';
import { POST_INDEX } from '../src/data/postIndex.ts';
import { NAME, SOURCE_URL } from '../src/data/site.ts';

const BUILD = resolve('build');
const FORMSPREE = 'https://formspree.io/**';

/** @type {Record<string, string>} */
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
};

/** @param {string} file */
async function isFile(file) {
  try {
    return (await stat(file)).isFile();
  } catch {
    return false;
  }
}

const NOT_FOUND = { file: join(BUILD, '404.html'), status: 404 };
// The 404's email link before it knows the path (NotFound.tsx).
const REPORT_HREF = 'mailto:mev@mevcaus.dev?subject=Broken%20link%20on%20mevcaus.dev';

/**
 * Finds the file Cloudflare Pages would serve for a path: the file itself,
 * then the path plus .html, then a folder's index.html, then 404.html with
 * status 404.
 * @param {string} pathname
 * @returns {Promise<{ file: string, status: number }>}
 */
async function resolveFile(pathname) {
  const base = resolve(BUILD, `.${decodeURIComponent(pathname)}`);
  if (base !== BUILD && !base.startsWith(BUILD + sep)) return NOT_FOUND;
  for (const file of [base, `${base}.html`, join(base, 'index.html')]) {
    if (await isFile(file)) return { file, status: 200 };
  }
  return NOT_FOUND;
}

/** @typedef {Map<string, { to: string, status: number }>} Redirects */

const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308]);

/**
 * The rules in build/_redirects, by source path. Each line is
 * "source target [status]", and Cloudflare's default status is 302. The
 * test server only handles exact paths, so a splat, a :placeholder, a 200
 * rewrite, or a repeated source (Cloudflare uses the first) is an error
 * here rather than a rule the tests quietly get wrong.
 * @returns {Promise<Redirects>}
 */
async function readRedirects() {
  /** @type {string} */
  let text;
  try {
    text = await readFile(join(BUILD, '_redirects'), 'utf8');
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      throw new Error('build/_redirects is missing. Run npm run build first.');
    }
    throw error;
  }
  /** @type {Redirects} */
  const rules = new Map();
  for (const line of text.split('\n')) {
    const rule = line.trim();
    if (rule === '' || rule.startsWith('#')) continue;
    const [from, to, code = '302'] = rule.split(/\s+/);
    const status = Number(code);
    if (/[*:]/.test(from)) throw new Error(`_redirects: the smoke server can't match "${from}"`);
    if (!REDIRECT_STATUSES.has(status)) throw new Error(`_redirects: "${rule}" isn't a redirect`);
    if (rules.has(from)) throw new Error(`_redirects: "${from}" has two rules`);
    rules.set(from, { to, status });
  }
  return rules;
}

/**
 * @param {Redirects} redirects
 * @returns {Promise<{ server: import('node:http').Server, origin: string }>}
 */
function serve(redirects) {
  const server = createServer(async (req, res) => {
    const { pathname, search } = new URL(req.url ?? '/', 'http://localhost');
    // Like Cloudflare Pages for exact-path rules: a match answers before
    // any file, and keeps the query string when the target has none.
    const rule = redirects.get(pathname);
    if (rule) {
      res.writeHead(rule.status, { Location: rule.to.includes('?') ? rule.to : rule.to + search });
      res.end();
      return;
    }
    const { file, status } = await resolveFile(pathname);
    res.writeHead(status, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
    res.end(await readFile(file));
  });
  return new Promise((done, fail) => {
    server.once('error', fail);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      if (typeof address !== 'object' || address === null) {
        fail(new Error(`expected a TCP address, got ${address}`));
        return;
      }
      done({ server, origin: `http://127.0.0.1:${address.port}` });
    });
  });
}

/**
 * The prerendered pages, read from the build itself: each HTML file whose
 * root carries data-path (scripts/prerender.mjs) is one. Also returns the
 * app's entry script, so a check can hold back exactly that file.
 * @returns {Promise<{ paths: string[], entry: string }>}
 */
async function readBuild() {
  const files = await readdir(BUILD, { recursive: true });
  const paths = [];
  for (const file of files.filter((name) => name.endsWith('.html'))) {
    const html = await readFile(join(BUILD, file), 'utf8');
    const match = html.match(/<div id="root" data-path="([^"]+)"/);
    if (match) paths.push(match[1]);
  }
  if (!paths.includes('/')) throw new Error("build/index.html isn't prerendered. Run npm run build first.");
  if (!paths.includes('/404')) throw new Error("build/404.html isn't prerendered. Run npm run build first.");

  const index = await readFile(join(BUILD, 'index.html'), 'utf8');
  const entry = index.match(/<script type="module"[^>]*\ssrc="([^"]+)"/)?.[1];
  if (!entry) throw new Error('build/index.html has no module script');
  return { paths: paths.sort(), entry };
}

/** @type {string[]} */
const failures = [];

/** @param {string} name @param {() => Promise<void>} check */
async function test(name, check) {
  try {
    await check();
    console.log(`ok    ${name}`);
  } catch (error) {
    failures.push(name);
    console.log(`FAIL  ${name}\n      ${error instanceof Error ? error.message : error}`);
  }
}

/** @param {boolean} condition @param {string} message */
function expect(condition, message) {
  if (!condition) throw new Error(message);
}

/**
 * Collects console errors and uncaught errors. In a production build React
 * reports a text or structure mismatch during hydration as one of these
 * (attribute mismatches are silent, so the checks below look at the page
 * after hydration, not just for errors).
 * @param {import('playwright').Page} page
 * @param {string} [notFound] A URL the test expects to answer 404. Chromium
 *   logs that as a failed load, which isn't an error here.
 */
function watchErrors(page, notFound) {
  /** @type {string[]} */
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() !== 'error') return;
    if (notFound && msg.location().url === notFound && msg.text().includes('status of 404')) return;
    errors.push(msg.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));
  return errors;
}

/** @param {string[]} errors */
function expectNoErrors(errors) {
  expect(errors.length === 0, `console errors:\n      ${errors.join('\n      ')}`);
}

/**
 * Waits until React owns the page's h1. Hydration (or a fresh render) tags
 * each DOM node it takes over with a __reactFiber key; a lazy route's h1
 * gets one only after its chunk loads.
 * @param {import('playwright').Page} page
 */
async function waitForReact(page) {
  await page.waitForFunction(() => {
    const h1 = document.querySelector('h1');
    return h1 !== null && Object.keys(h1).some((key) => key.startsWith('__reactFiber$'));
  });
}

/** @param {import('playwright').Page} page */
async function onlyH1(page) {
  const h1 = page.locator('h1');
  expect((await h1.count()) === 1, `expected one h1, found ${await h1.count()}`);
  return ((await h1.textContent()) ?? '').trim();
}

/** @param {import('playwright').Page} page */
function stylesheets(page) {
  return page.evaluate(() => [...document.styleSheets].map((sheet) => sheet.href ?? 'inline'));
}

/**
 * What the page rail (src/styles/rail.css) draws beside each section: its
 * line (the section's ::after) and its stop (the heading's ::before). A
 * pseudo-element that isn't drawn has content "none".
 * @param {import('playwright').Page} page
 */
function railParts(page) {
  return page.locator('main .section').evaluateAll((sections) =>
    sections.map((section) => ({
      line: getComputedStyle(section, '::after').content !== 'none',
      stop:
        getComputedStyle(section.querySelector('.section-title') ?? section, '::before').content !==
        'none',
    }))
  );
}

const REDIRECTS = await readRedirects();
const { server, origin } = await serve(REDIRECTS);
const browser = await chromium.launch();

try {
  const { paths, entry } = await readBuild();
  /** @type {Record<string, { h1: string, title: string, css: string[] }>} */
  const prerendered = {};

  // JS off first: what the build wrote is what a reader without JS gets.
  const noJs = await browser.newContext({ javaScriptEnabled: false });
  for (const path of paths) {
    await test(`${path} renders with JS off`, async () => {
      const page = await noJs.newPage();
      await page.goto(origin + path);
      const h1 = await onlyH1(page);
      expect(h1.length > 0, 'the h1 is empty');
      const font = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
      expect(font.includes('IBM Plex Sans'), `CSS didn't load (body font is ${font})`);
      // index.css turns off list markers, and Safari then stops announcing a
      // list as a list unless it says role="list".
      const bare = await page.locator('ul:not([role="list"]), ol:not([role="list"])').count();
      expect(bare === 0, `${bare} list(s) without role="list"`);
      prerendered[path] = { h1, title: await page.title(), css: await stylesheets(page) };
      await page.close();
    });
  }
  await noJs.close();

  // With JS off nothing sets data-theme, so the colors follow the system.
  await test('JS off follows a dark system setting', async () => {
    const dark = await browser.newContext({ javaScriptEnabled: false, colorScheme: 'dark' });
    const page = await dark.newPage();
    await page.goto(origin + '/');
    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(bg === 'rgb(15, 17, 19)', `the background is ${bg}, not the dark --bg`);
    await dark.close();
  });

  // The prerender can't know the theme, but the toggle's name must be right
  // before the app loads: the inline script sets data-theme and the CSS
  // shows the matching name. Block the app's JS to see that moment.
  for (const colorScheme of /** @type {const} */ (['light', 'dark'])) {
    await test(`the toggle is named for ${colorScheme} before hydration`, async () => {
      const toggle = `Switch to ${colorScheme === 'light' ? 'dark' : 'light'} mode`;
      const early = await browser.newContext({ colorScheme });
      await early.route('**/assets/*.js', (route) => route.abort());
      const page = await early.newPage();
      await page.goto(origin + '/');
      const toggles = await page.getByRole('button', { name: toggle, exact: true }).count();
      expect(toggles === 1, `no theme toggle named "${toggle}" before the JS runs`);
      await early.close();
    });
  }

  for (const colorScheme of /** @type {const} */ (['light', 'dark'])) {
    const toggle = `Switch to ${colorScheme === 'light' ? 'dark' : 'light'} mode`;
    const context = await browser.newContext({ colorScheme });
    for (const path of paths) {
      await test(`${path} hydrates in ${colorScheme}`, async () => {
        const before = prerendered[path];
        expect(before !== undefined, 'no JS off result to compare with');
        const page = await context.newPage();
        const errors = watchErrors(page);
        await page.goto(origin + path, { waitUntil: 'networkidle' });
        await waitForReact(page);

        const h1 = await onlyH1(page);
        expect(h1 === before.h1, `h1 is "${h1}", prerendered as "${before.h1}"`);
        // Each page's title is written twice: in entry-server.tsx for the
        // prerender and in its useDocumentTitle call, which runs in an effect
        // after hydration. Wait out the effect, then they must agree.
        const sameTitle = await page
          .waitForFunction((want) => document.title === want, before.title, { timeout: 2000 })
          .then(() => true, () => false);
        expect(sameTitle, `title is "${await page.title()}", prerendered as "${before.title}"`);
        // A stylesheet that only shows up with JS means the prerendered page
        // painted without it.
        const added = (await stylesheets(page)).filter((href) => !before.css.includes(href));
        expect(added.length === 0, `stylesheets missing from the HTML: ${added.join(', ')}`);
        const toggles = await page.getByRole('button', { name: toggle, exact: true }).count();
        expect(toggles === 1, `no theme toggle named "${toggle}"`);
        expectNoErrors(errors);
        await page.close();
      });
    }
    await context.close();
  }

  // axe-core checks names, roles, ARIA, and the contrast it can compute.
  // Any violation fails. Contrast it can't compute (text over a
  // pseudo-element: the page rail, code blocks, the drawings) comes back
  // "incomplete", not as a violation; those colors were measured by hand.
  const axeScript = fileURLToPath(import.meta.resolve('axe-core/axe.min.js'));
  for (const path of paths) {
    await test(`${path} has no axe violations at 1440, 390, and 320, light and dark`, async () => {
      /** @type {string[]} */
      const found = [];
      for (const colorScheme of /** @type {const} */ (['light', 'dark'])) {
        // 320: where a post's "Updated" and repo links stack on phones.
        for (const width of [1440, 390, 320]) {
          const context = await browser.newContext({ colorScheme, viewport: { width, height: 900 } });
          const page = await context.newPage();
          await page.goto(origin + path, { waitUntil: 'networkidle' });
          await waitForReact(page);
          await page.addScriptTag({ path: axeScript });
          const violations = await page.evaluate(async () => {
            const axe = /** @type {typeof import('axe-core')} */ (
              /** @type {Window & { axe?: unknown }} */ (window).axe
            );
            // target-size (WCAG 2.2) is off by default in axe, but Lighthouse runs it.
            const results = await axe.run(document, {
              resultTypes: ['violations'],
              rules: { 'target-size': { enabled: true } },
            });
            return results.violations.map(
              (rule) => `${rule.id}: ${rule.nodes.map((node) => node.target.join(' ')).join(', ')}`
            );
          });
          found.push(...violations.map((violation) => `${width} ${colorScheme}, ${violation}`));
          await context.close();
        }
      }
      expect(found.length === 0, `axe violations:\n      ${found.join('\n      ')}`);
    });
  }

  // Reader view (Firefox runs this same library, and Safari's likely
  // descends from the same original) keeps what a page reads as, not what
  // it looks like. It drops a block whose text is over a fifth links, or a
  // heading or list whose id or class says "contact", which once took the
  // hero's role line and the Contact heading out and left "Resume and
  // profiles" naming nothing. A post's closing ask was once a footer that
  // scored too low beside the post body, so Reader lost the only address
  // it had; the links under it should still drop out (WritingPost.tsx).
  // Pinned in package.json: a new version can score blocks another way.
  const readabilityScript = fileURLToPath(import.meta.resolve('@mozilla/readability/Readability.js'));
  await test('Reader view keeps every heading, the hero\'s role, every home address, a post\'s closing ask, and no label alone', async () => {
    const context = await browser.newContext();
    const page = await context.newPage();
    /** @type {string[]} */
    const lost = [];
    for (const path of paths) {
      await page.goto(origin + path, { waitUntil: 'networkidle' });
      await waitForReact(page);
      await page.addScriptTag({ path: readabilityScript });
      const problems = await page.evaluate(({ home, post }) => {
        const Readability = /** @type {typeof import('@mozilla/readability').Readability} */ (
          /** @type {Window & { Readability?: unknown }} */ (window).Readability
        );
        const parsed = new Readability(/** @type {Document} */ (document.cloneNode(true)), { keepClasses: true }).parse();
        if (!parsed?.content) return ['no article at all'];
        const reader = new DOMParser().parseFromString(parsed.content, 'text/html');
        /** @param {Element} el */
        const said = (el) => `${el.tagName} "${el.textContent?.replace(/\s+/g, ' ').trim()}"`;
        const kept = new Set([...reader.querySelectorAll('h2, h3, h4')].map(said));
        const found = [...document.querySelectorAll('main h2, main h3, main h4')]
          .filter((heading) => !heading.closest('nav, aside') && !kept.has(said(heading)))
          .map((heading) => `dropped ${said(heading)}`);
        for (const label of reader.querySelectorAll('.log-row > .log-meta')) {
          const rest = [...(label.parentElement?.children ?? [])].filter((el) => el !== label && el.textContent?.trim());
          if (rest.length === 0) found.push(`label "${label.textContent?.trim()}" names nothing`);
        }
        // A post's byline note is an aside, which Reader leaves out, so its
        // closing ask (HiringAsk) is a reader's one way to write there: its
        // address and its question must stay. The home page's addresses
        // must each stay once.
        if (post) {
          const readerText = reader.body.textContent?.replace(/\s+/g, ' ') ?? '';
          const mailto = document.querySelector('main .hiring-ask a[href^="mailto:"]')?.getAttribute('href');
          if (!mailto) found.push('has no closing ask with an email link');
          else if (!reader.querySelector(`a[href="${mailto}"]`)) found.push("dropped the closing ask's email link");
          const question = document.querySelector('main .hiring-ask-question')?.textContent?.replace(/\s+/g, ' ').trim();
          if (question && !readerText.includes(question)) found.push(`dropped the closing question "${question}"`);
          if (reader.querySelector('a[href="/"]') || readerText.includes('More about me')) found.push('kept the way-back links after the ask');
        }
        if (home) {
          if (!reader.querySelector('.hero-ask')) found.push("dropped the hero's role line");
          const hrefs = new Set(
            [...document.querySelectorAll('main .profile-links a, main a[href^="mailto:"]')].map((a) => a.getAttribute('href')),
          );
          const readerHrefs = new Set([...reader.querySelectorAll('a')].map((a) => a.getAttribute('href')));
          for (const href of hrefs) {
            const absolute = href && new URL(href, location.href).href;
            if (!readerHrefs.has(href) && !readerHrefs.has(absolute ?? null)) found.push(`dropped every link to ${href}`);
          }
        }
        return found;
      }, { home: path === '/', post: path.startsWith('/writing/') });
      lost.push(...problems.map((problem) => `${path}: ${problem}`));
    }
    await context.close();
    expect(lost.length === 0, `in Reader view:\n      ${lost.join('\n      ')}`);
  });

  // With site data blocked, even reading localStorage throws. The page must
  // still pick a theme (or the toggle stays hidden) and switch without errors.
  await test('the theme works with site storage blocked', async () => {
    const blocked = await browser.newContext({ colorScheme: 'light' });
    await blocked.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', {
        get() {
          throw new DOMException('The operation is insecure.', 'SecurityError');
        },
      });
    });
    const page = await blocked.newPage();
    const errors = watchErrors(page);
    await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
    await waitForReact(page);
    const theme = () => page.evaluate(() => document.documentElement.getAttribute('data-theme'));
    const before = await theme();
    expect(before === 'light', `data-theme is ${before}, the system setting is light`);
    await page
      .getByRole('button', { name: 'Switch to dark mode', exact: true })
      .click({ timeout: 2000 });
    const after = await theme();
    expect(after === 'dark', `after the toggle, data-theme is ${after}`);
    expectNoErrors(errors);
    await blocked.close();
  });

  const context = await browser.newContext();

  await test('an unknown path answers 404 and shows the 404 page', async () => {
    const page = await context.newPage();
    const url = `${origin}/smoke-test-missing`;
    const errors = watchErrors(page, url);
    const response = await page.goto(url, { waitUntil: 'networkidle' });
    expect(response?.status() === 404, `the status is ${response?.status()}, not 404`);
    await waitForReact(page);
    await onlyH1(page);
    expect((await page.locator('#not-found-title').count()) === 1, 'no 404 heading');
    const shown = await page.locator('.not-found-code code').textContent();
    expect(shown === '/smoke-test-missing', `the 404 page shows the path as "${shown}"`);
    // "Email me and I'll fix it": the link's subject names the broken path.
    // Compared raw, so spaces encoded as + (which mail apps show) fail.
    const report = await page.locator('.not-found-links a[href^="mailto:"]').getAttribute('href');
    expect(
      report === `${REPORT_HREF}%3A%20%2Fsmoke-test-missing`,
      `the 404's email link is ${report}`
    );
    // On phones the header's mark is only its glyph, so the home link is
    // where the 404 says whose site this is.
    const home = await page.locator('.not-found-links a[href="/"]').textContent();
    expect(home?.includes('Mev Causevic') === true, `the 404's home link reads "${home}"`);
    // The title has the same shape as the prerendered /writing title. The
    // app sets it in an effect, so wait for it rather than read once.
    const writing = await readFile(join(BUILD, 'writing.html'), 'utf8');
    const writingTitle = writing.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
    const want = writingTitle.replace(/^Writing \| /, 'Not found | ');
    expect(want !== writingTitle, `build/writing.html's title is "${writingTitle}"`);
    const titled = await page
      .waitForFunction((title) => document.title === title, want, { timeout: 2000 })
      .then(() => true, () => false);
    expect(titled, `the 404 tab reads "${await page.title()}", not "${want}"`);
    expectNoErrors(errors);
    await page.close();
  });

  // src/routes.ts: an unknown path, and a mistyped post address under
  // /writing/, are the 404 page with the server's status at their own
  // address, and React takes over 404.html there instead of rendering again.
  await test('an unknown path shows the 404 HTML before the JS, then keeps it', async () => {
    for (const path of ['/smoke-test-missing', '/writing/smoke-test-missing']) {
      const page = await context.newPage();
      const url = `${origin}${path}`;
      const errors = watchErrors(page, url);
      let heldBack = false;
      let release = () => {};
      const held = new Promise((done) => (release = () => done(undefined)));
      await page.route(
        (u) => u.pathname === entry,
        async (route) => {
          heldBack = true;
          await held;
          await route.continue();
        }
      );
      try {
        const response = await page.goto(url, { waitUntil: 'commit' });
        expect(response?.status() === 404, `${path}: the status is ${response?.status()}, not 404`);
        // Parsing is done (and the inline script has run) once the state
        // leaves "loading"; the held module script runs after that.
        await page.waitForFunction(() => document.readyState !== 'loading');
        expect(heldBack, `${path}: ${entry} was never requested, so the JS may have run already`);
        const heading = page.locator('#not-found-title');
        expect((await heading.count()) === 1, `${path}: no 404 heading before the JS runs`);
        // The HTML can't know the path, so its email subject leaves it out.
        const report = await page.locator('.not-found-links a[href^="mailto:"]').getAttribute('href');
        expect(report === REPORT_HREF, `${path}: before the JS, the 404's email link is ${report}`);
        await heading.evaluate((h1) => h1.setAttribute('data-smoke', 'kept'));
      } finally {
        release();
      }
      // The path shows only once hydration is done.
      await page.locator('.not-found-code code', { hasText: path }).waitFor({ timeout: 2000 });
      const { pathname } = new URL(page.url());
      expect(pathname === path, `${path}: ended at ${pathname}`);
      const kept = await page.locator('#not-found-title[data-smoke="kept"]').count();
      expect(kept === 1, `${path}: the app rendered the 404 page again instead of taking over its HTML`);
      const posts = await page.locator('.not-found-posts a').count();
      expect(posts > 0, `${path}: the 404 page lists no posts`);
      expectNoErrors(errors);
      await page.close();
    }
  });

  await test('the header marks Writing by the page shown, not the URL', async () => {
    const page = await context.newPage();
    /** @param {string} path */
    const current = async (path) => {
      await page.goto(`${origin}${path}`, { waitUntil: 'networkidle' });
      await waitForReact(page);
      const nav = page.getByRole('navigation', { name: 'Main' });
      return nav.getByRole('link', { name: 'Writing' }).getAttribute('aria-current');
    };
    const atList = await current('/Writing');
    expect(atList === 'page', `at /Writing, aria-current is ${atList}`);
    for (const missing of ['/writing/a/b', '/writing/smoke-test-missing']) {
      const atMissing = await current(missing);
      expect(atMissing === null, `at ${missing} (a 404), aria-current is ${atMissing}`);
    }
    await page.close();
  });

  // src/hooks/useNoIndex.ts: the 404 page's noindex goes when a link in the
  // app leaves it, and comes back with Back.
  await test("the 404 page's noindex stays on the 404 page", async () => {
    const page = await context.newPage();
    const url = `${origin}/smoke-test-missing`;
    const errors = watchErrors(page, url);
    await page.goto(url, { waitUntil: 'networkidle' });
    await waitForReact(page);
    const robots = () =>
      page.evaluate(() =>
        Array.from(document.querySelectorAll('meta[name="robots"]'), (meta) => meta.getAttribute('content')),
      );
    const at404 = await robots();
    expect(at404.join() === 'noindex', `the 404 page's robots tags are [${at404.join()}]`);
    await page.locator('.not-found-posts a').first().click();
    await page.locator('h1.post-title').waitFor();
    const atPost = await robots();
    expect(atPost.length === 0, `a post opened from the 404 page has robots tags [${atPost.join()}]`);
    await page.goBack();
    await page.locator('#not-found-title').waitFor();
    const back = await robots();
    expect(back.join() === 'noindex', `back on the 404 page, the robots tags are [${back.join()}]`);
    expectNoErrors(errors);
    await page.close();
  });

  // src/router.tsx: a link inside the site opens the page without a reload,
  // at the top with focus on its h1, and Back returns without a reload to
  // where the reader was (the browser restores it, since Back is a POP),
  // with focus on the link they left from.
  await test('links inside the site open pages without a reload', async () => {
    const page = await context.newPage();
    const errors = watchErrors(page);
    await page.goto(origin, { waitUntil: 'networkidle' });
    await waitForReact(page);
    // A reload starts a new document, which drops this.
    await page.evaluate(() => {
      document.documentElement.dataset.smoke = 'same-document';
    });
    const kept = () => page.evaluate(() => document.documentElement.dataset.smoke === 'same-document');

    // The home page's Writing list is far down, so the click starts scrolled.
    const link = page.locator('#writing .log-title-link').first();
    await link.scrollIntoViewIfNeeded();
    const left = await page.evaluate(() => window.scrollY);
    expect(left > 0, 'the Writing list is in the first screen, so nothing checks the scroll');
    await link.click();
    await page.waitForURL(/\/writing\/[^/]+$/);
    const postPath = new URL(page.url()).pathname;
    await page.locator('h1.post-title').waitFor();
    expect(await kept(), 'opening a post reloaded the page');
    const top = await page.evaluate(() => window.scrollY);
    expect(top === 0, `the post opened at scrollY ${top}, not the top`);
    // focusLanding in usePageLanding.ts, so a screen reader announces the post.
    const focused = await page.evaluate(() => document.activeElement?.matches('h1.post-title'));
    expect(focused === true, "focus isn't on the post's h1");

    // Every scroll position Back passes through, to catch a glide (an
    // html scroll-behavior of smooth animates the browser's restore too).
    await page.evaluate(() => {
      /** @type {number[]} */
      const seen = [];
      const sample = () => {
        seen.push(window.scrollY);
        document.documentElement.dataset.smokeScrolls = seen.join(' ');
        requestAnimationFrame(sample);
      };
      requestAnimationFrame(sample);
    });
    await page.goBack();
    await page.waitForURL(`${origin}/`);
    await page.locator('#work').waitFor();
    expect(await kept(), 'Back reloaded the page');
    // focusReturn in usePageLanding.ts: back on the link the post was opened from.
    const onLink = await page
      .waitForFunction(
        (href) => document.activeElement?.matches(`#writing .log-title-link[href="${href}"]`),
        postPath,
        { timeout: 2000 },
      )
      .then(() => true, () => false);
    expect(onLink, "after Back, focus isn't on the link the post was opened from");
    const restored = await page
      .waitForFunction((y) => Math.abs(window.scrollY - y) < 2, left, { timeout: 2000 })
      .then(() => true, () => false);
    const back = await page.evaluate(() => window.scrollY);
    expect(restored, `Back landed at scrollY ${back}, the reader left from ${left}`);
    const between = await page.evaluate(
      (y) => (document.documentElement.dataset.smokeScrolls ?? '').split(' ').map(Number).filter((at) => at > 2 && at < y - 2),
      left,
    );
    expect(between.length === 0, `Back glided through ${between.length} frames (${between.slice(0, 3).join(', ')}) on its way to ${left}`);

    expectNoErrors(errors);
    await page.close();

    // After a header #link the entry keeps its #projects. On a page that
    // hasn't been Back before, Chromium then jumps there instead of where
    // the reader was, and so would useHashScroll on the remount; both are
    // put back (usePageLanding.ts, useHashScroll.ts).
    const fresh = await context.newPage();
    const freshErrors = watchErrors(fresh);
    await fresh.goto(origin, { waitUntil: 'networkidle' });
    await waitForReact(fresh);
    await fresh.locator('header nav a[href="#projects"]').click();
    await fresh.waitForURL(`${origin}/#projects`);
    const freshLink = fresh.locator('#writing .log-title-link').first();
    await freshLink.scrollIntoViewIfNeeded();
    const leftAgain = await fresh.evaluate(() => window.scrollY);
    await freshLink.click();
    await fresh.waitForURL(/\/writing\/[^/]+$/);
    await fresh.locator('h1.post-title').waitFor();
    await fresh.goBack();
    await fresh.waitForURL(`${origin}/#projects`);
    await fresh.locator('#work').waitFor();
    // A jump would come a moment after Back, so wait past it.
    await fresh.waitForTimeout(500);
    const backAgain = await fresh.evaluate(() => window.scrollY);
    expect(Math.abs(backAgain - leftAgain) < 2, `after a header link, Back landed at scrollY ${backAgain}, the reader left from ${leftAgain}`);
    // The entry forgets that position once used, so a later Back that the
    // browser restores on its own isn't sent back to it.
    await fresh.evaluate(() => window.scrollTo({ top: 1000, behavior: 'instant' }));
    await fresh.goForward();
    await fresh.locator('h1.post-title').waitFor();
    await fresh.goBack();
    await fresh.waitForURL(`${origin}/#projects`);
    await fresh.locator('#work').waitFor();
    await fresh.waitForTimeout(500);
    const backLater = await fresh.evaluate(() => window.scrollY);
    expect(Math.abs(backLater - 1000) < 2, `a second Back landed at scrollY ${backLater}, the reader left from 1000`);
    expectNoErrors(freshErrors);
    await fresh.close();
  });

  // Every page but home sets its title with useDocumentTitle, which puts the
  // site title back when the page unmounts, so leaving a post in the app must
  // land on the same title the home page was prerendered with.
  await test('leaving a post restores the home title', async () => {
    const index = await readFile(join(BUILD, 'index.html'), 'utf8');
    const homeTitle = index.match(/<title>([^<]*)<\/title>/)?.[1];
    expect(Boolean(homeTitle), 'build/index.html has no title');
    const post = paths.find((path) => path.startsWith('/writing/'));
    expect(post !== undefined, 'no prerendered post');
    const page = await context.newPage();
    const errors = watchErrors(page);
    await page.goto(`${origin}${post}`, { waitUntil: 'networkidle' });
    await waitForReact(page);
    const postTitle = await page.title();
    expect(postTitle !== homeTitle, `the post kept the home title "${postTitle}"`);
    await page.locator('header nav a[href="/#contact"]').click();
    await page.waitForURL(`${origin}/#contact`);
    // The URL changes on click, before the home page renders, so wait.
    const onContact = await page
      .waitForFunction(() => document.activeElement?.matches('#contact h2'), null, { timeout: 2000 })
      .then(() => true, () => false);
    expect(onContact, "focus isn't on the Contact heading");
    // The title is put back in an effect cleanup, which can run just after
    // the home page appears, so wait for it rather than read it once.
    const restored = await page
      .waitForFunction((want) => document.title === want, homeTitle, { timeout: 2000 })
      .then(() => true, () => false);
    const title = await page.title();
    expect(restored, `title is "${title}", home was prerendered as "${homeTitle}"`);
    expectNoErrors(errors);
    await page.close();
  });

  // The browser's own #link jump focuses the page itself, so a keyboard
  // user loses the ring. useSamePageLinkFocus in usePageLanding.ts moves
  // focus to the heading the link lands on, as a link from another page
  // does: a ring by keyboard, none by mouse. The post's "Updated" link points
  // at the heading itself, the skip link at main, and the update's link back
  // at a code caption, which takes focus as a heading would. "#top" stays the
  // browser's, and Back lets go of the heading, since it restores the scroll
  // position but not focus.
  await test('a #link on the same page focuses the heading it lands on', async () => {
    const post = '/writing/two-sources-of-truth-zero-reconciliation';
    const cases = [
      { path: '/', link: 'header nav a[href="#contact"]', heading: '#contact h2', key: true },
      { path: '/', link: 'a[href="#javadropbox"]', heading: '#javadropbox h3', key: true },
      { path: '/', link: 'a.skip-link', heading: 'main h1', key: true },
      { path: '/', link: 'header nav a[href="#projects"]', heading: '#projects h2', key: false },
      { path: post, link: 'a.post-updated', heading: 'h2[id^="update-"]', key: true },
      // The update's way back lands on the first code caption.
      { path: post, link: 'a.post-back-link', heading: '#post-code-1', key: true },
      { path: post, link: 'a.post-back-link', heading: '#post-code-1', key: false },
    ];
    const page = await context.newPage();
    const errors = watchErrors(page);
    const active = () => page.evaluate(() => document.activeElement?.tagName);
    for (const { path, link, heading, key } of cases) {
      await page.goto(`${origin}${path}`, { waitUntil: 'networkidle' });
      await waitForReact(page);
      if (key) {
        await page.locator(link).first().focus();
        await page.keyboard.press('Enter');
      } else {
        await page.locator(link).first().click();
      }
      const landed = await page
        .waitForFunction((h) => document.activeElement?.matches(h), heading, { timeout: 2000 })
        .then(() => true, () => false);
      expect(landed, `${path}: after ${link}, focus is on ${await active()}, not ${heading}`);
      const state = await page.evaluate((h) => ({
        top: document.querySelector(h)?.getBoundingClientRect().top ?? -1,
        ring: document.activeElement?.matches(':focus-visible'),
      }), heading);
      // The skip link's h1 sits under the header, so it may land lower.
      expect(state.top >= 0 && state.top < 240, `${path}: ${heading} is at ${Math.round(state.top)}px after the jump`);
      expect(state.ring === key, `${path}: after a ${key ? 'key' : 'click'} on ${link}, the ring is ${state.ring ? 'on' : 'off'}`);
    }
    // Back from a jump: the heading lets go, so Tab doesn't leap to it.
    await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
    await waitForReact(page);
    await page.locator('a[href="#support-assistant"]').focus();
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => document.activeElement?.matches('#support-assistant h3'), null, { timeout: 2000 });
    await page.goBack();
    const released = await page
      .waitForFunction(() => !document.activeElement?.matches(':is(h1, h2, h3)'), null, { timeout: 2000 })
      .then(() => true, () => false);
    expect(released, `after Back, focus is still on a heading (${await active()})`);
    // Back to a post's #update entry: Chromium would leave focus on the
    // page, so it goes back to the link the reader left from.
    await page.goto(`${origin}${post}`, { waitUntil: 'networkidle' });
    await waitForReact(page);
    await page.locator('a.post-updated').focus();
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => document.activeElement?.matches('h2[id^="update-"]'), null, { timeout: 2000 });
    await page.locator('header nav a[href="/#contact"]').focus();
    await page.keyboard.press('Enter');
    await page.waitForURL(`${origin}/#contact`);
    await page.waitForFunction(() => document.activeElement?.matches('#contact h2'), null, { timeout: 2000 });
    await page.goBack();
    const returned = await page
      .waitForFunction(() => document.activeElement?.matches('header nav a[href="/#contact"]'), null, { timeout: 2000 })
      .then(() => true, () => false);
    expect(returned, `after Back to ${post}#update, focus is on ${await active()}, not the link it left from`);
    // "#top" has no element: focus stays on the link, at the top.
    await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
    await waitForReact(page);
    await page.evaluate(() => window.scrollTo(0, 2000));
    await page.evaluate(() => {
      const mark = document.querySelector('a.site-mark');
      if (mark instanceof HTMLElement) mark.focus({ preventScroll: true });
    });
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => window.scrollY === 0, null, { timeout: 2000 });
    const onMark = await page.evaluate(() => document.activeElement?.matches('a.site-mark'));
    expect(onMark === true, `after "#top", focus is on ${await active()}, not the site mark`);
    expectNoErrors(errors);
    await page.close();
  });

  // From 641px up in windows over 32em tall the header sticks
  // (SiteHeader.css), and the page's scroll padding keeps what a #link or
  // Tab brings into view below it. If the header ever grows past that
  // padding, a heading or a focus ring (2px, 2px out) would land under it.
  // Short windows let it scroll away; phones held upright hide it while
  // the reader scrolls down (useHeadroom.ts, checked below).
  await test('the sticky header never covers a #link target or a focus ring', async () => {
    const page = await context.newPage();
    const errors = watchErrors(page);
    const headerBottom = () => page.evaluate(() => document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? -1);
    for (const [width, height] of [[1440, 900], [744, 1133]]) {
      await page.setViewportSize({ width, height });
      await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
      await waitForReact(page);
      const hrefs = await page.evaluate(() =>
        [...new Set([...document.querySelectorAll('a[href^="#"]:not(.skip-link)')].map((a) => a.getAttribute('href') ?? ''))].filter(
          (href) => href !== '#top',
        ),
      );
      expect(hrefs.length >= 6, `${width}: only ${hrefs.length} #links on /`);
      for (const href of hrefs) {
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
        await page.locator(`a[href="${href}"]`).first().click();
        await page.waitForFunction((h) => location.hash === h, href, { timeout: 2000 });
        await page.waitForTimeout(100);
        const bottom = await headerBottom();
        const top = await page.evaluate((id) => {
          const target = document.getElementById(id);
          return target?.querySelector('h2, h3')?.getBoundingClientRect().top ?? target?.getBoundingClientRect().top ?? null;
        }, href.slice(1));
        expect(bottom > 0 && top !== null && top >= bottom, `${width}: ${href} puts its heading at ${top}px, under the header's bottom at ${bottom}px`);
      }
      // The header's own links land each section's top edge behind the
      // hairline, so no strip of the section before shows under it. That
      // includes Contact, the last section, which can only scroll that far
      // because of its min-height (SiteHeader.css).
      const sectionLinks = await page.evaluate(() =>
        [...document.querySelectorAll('.site-header nav a[href^="#"]')].map((a) => a.getAttribute('href') ?? ''),
      );
      expect(sectionLinks.includes('#contact'), `${width}: the header has no #contact link (${sectionLinks.join(', ')})`);
      for (const href of sectionLinks) {
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
        await page.locator(`.site-header nav a[href="${href}"]`).click();
        await page.waitForFunction((h) => location.hash === h, href, { timeout: 2000 });
        await page.waitForTimeout(100);
        const bottom = await headerBottom();
        const top = await page.evaluate((id) => document.getElementById(id)?.getBoundingClientRect().top ?? null, href.slice(1));
        expect(
          top !== null && top <= bottom && top >= bottom - 2,
          `${width}: the header's ${href} puts the section's top at ${top}px, not behind the hairline at ${bottom}px`,
        );
      }
      // Shift+Tab back up the page from the footer: every ring clears it.
      await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
      await page.evaluate(() => /** @type {HTMLElement | null} */ (document.querySelector('.site-footer a'))?.focus());
      const covered = [];
      for (let i = 0; i < 80; i += 1) {
        await page.keyboard.press('Shift+Tab');
        const stop = await page.evaluate(() => {
          const el = document.activeElement;
          if (!el || el === document.body || el.closest('.site-header')) return null;
          return { name: (el.textContent ?? '').trim().slice(0, 30), top: el.getBoundingClientRect().top };
        });
        if (!stop) break;
        const bottom = await headerBottom();
        if (stop.top - 4 < bottom) covered.push(`"${stop.name}" at ${Math.round(stop.top)}px`);
      }
      expect(covered.length === 0, `${width}: rings under the header (bottom ${await headerBottom()}px): ${covered.join(', ')}`);
      // Tabbing inside the header mid-page leaves the page where it is.
      await page.evaluate(() => window.scrollTo({ top: 3000, behavior: 'instant' }));
      await page.locator('.theme-toggle').focus();
      for (let i = 0; i < 3; i += 1) await page.keyboard.press('Shift+Tab');
      const y = await page.evaluate(() => window.scrollY);
      expect(y === 3000, `${width}: Shift+Tab inside the header scrolled the page from 3000 to ${y}`);
    }
    await page.setViewportSize({ width: 1280, height: 500 });
    await page.evaluate(() => window.scrollTo({ top: 2000, behavior: 'instant' }));
    const shortBottom = await headerBottom();
    expect(shortBottom <= 0, `1280x500: the header should scroll away, its bottom is at ${shortBottom}px`);
    expectNoErrors(errors);
    await page.close();
  });

  // On phones held upright the header hides while the reader scrolls down
  // and comes back when they scroll up (useHeadroom.ts). A jump back up
  // (a #link, Back) or a scroll Tab causes isn't the reader, so it stays
  // hidden; focus inside it always shows it.
  await test('on phones the header hides going down and comes back going up', async () => {
    const page = await context.newPage();
    const errors = watchErrors(page);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
    await waitForReact(page);
    const header = () =>
      page.evaluate(() => {
        const el = document.querySelector('.site-header');
        if (!(el instanceof HTMLElement)) return { state: '', top: NaN, bottom: NaN, y: NaN };
        const box = el.getBoundingClientRect();
        return { state: el.dataset.headroom ?? '', top: box.top, bottom: box.bottom, y: window.scrollY };
      });
    // The slide is 200ms.
    const settle = () => page.waitForTimeout(300);
    const expectState = async (/** @type {string} */ state, /** @type {string} */ after) => {
      await settle();
      const now = await header();
      const shown = now.top === 0 && now.bottom > 0;
      const hidden = now.bottom <= 0;
      expect(
        now.state === state && (state === 'shown' ? shown : hidden),
        `390x844, after ${after} (scrollY ${now.y}): the header is ${now.state} with its box at ${now.top} to ${now.bottom}px, not ${state}`,
      );
    };
    await expectState('shown', 'load');
    // Starting it leaves nothing inline on the header, only data flags.
    const style = await page.locator('.site-header').getAttribute('style');
    expect(style === null, `390x844: the header has style="${style}" after it starts`);
    await page.mouse.wheel(0, 1200);
    await expectState('hidden', 'scrolling down 1200px');
    await page.mouse.wheel(0, -4);
    await expectState('hidden', 'a 4px drag up');
    await page.mouse.wheel(0, -24);
    await expectState('hidden', 'a 24px nudge up');
    await page.mouse.wheel(0, -120);
    await expectState('shown', 'scrolling up 120px');
    // Tab doesn't scroll to an element already on screen, so a ring that
    // lands under the shown header hides it.
    const under = await page.evaluate(() => {
      const stops = [...document.querySelectorAll('main a[href], main button, main summary')].filter(
        (el) => el instanceof HTMLElement && el.getClientRects().length > 0,
      );
      const i = Math.floor(stops.length / 2);
      const [link, next] = /** @type {HTMLElement[]} */ (stops.slice(i, i + 2));
      if (!link || !next) return null;
      window.scrollBy({ top: link.getBoundingClientRect().top - 20, behavior: 'instant' });
      return { name: (link.textContent ?? '').trim().slice(0, 30), i };
    });
    expect(under !== null, '390x844: no two focusable stops in main');
    await settle();
    // The link is now at 20px; show the header over it as a scroll up would.
    await page.evaluate((i) => {
      const header = document.querySelector('.site-header');
      if (header instanceof HTMLElement) header.dataset.headroom = 'shown';
      const stops = [...document.querySelectorAll('main a[href], main button, main summary')].filter(
        (el) => el instanceof HTMLElement && el.getClientRects().length > 0,
      );
      /** @type {HTMLElement} */ (stops[i + 1]).focus({ preventScroll: true });
    }, under?.i ?? 0);
    await expectState('shown', 'showing the header over a link');
    await page.keyboard.press('Shift+Tab');
    await expectState('hidden', `Shift+Tab back to "${under?.name}" at 20px, under the header`);
    await page.evaluate(() => window.scrollTo({ top: 4000, behavior: 'instant' }));
    await expectState('hidden', 'a jump down to 4000');
    await page.evaluate(() => document.getElementById('work')?.scrollIntoView());
    await expectState('hidden', 'a jump back up to #work');
    await page.evaluate(() => /** @type {HTMLElement | null} */ (document.querySelector('.site-nav a'))?.focus());
    await settle();
    const focused = await header();
    expect(focused.top === 0, `390x844: with focus on a nav link the header's top is at ${focused.top}px`);
    await page.evaluate(() => /** @type {HTMLElement | null} */ (document.activeElement)?.blur());
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expectState('shown', 'going back to the top');
    expectNoErrors(errors);
    await page.close();
    // A tap focuses the toggle on Android; that mustn't pin the header.
    const touch = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
    const phone = await touch.newPage();
    await phone.goto(`${origin}/`, { waitUntil: 'networkidle' });
    await waitForReact(phone);
    await phone.tap('.theme-toggle');
    await phone.tap('.theme-toggle');
    await phone.evaluate(() => /** @type {HTMLElement | null} */ (document.querySelector('.theme-toggle'))?.focus());
    await phone.mouse.wheel(0, 2000);
    await phone.waitForTimeout(300);
    const pinned = await phone.evaluate(() => document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? -1);
    expect(pinned <= 0, `390x844: after a tap on the theme toggle and a scroll down the header's bottom is at ${pinned}px`);
    await touch.close();
  });

  // A post names its project by id (postIndex.ts), and WritingPost links
  // that project's public repo at the end. A misspelled id is a type error
  // (ProjectId), so this checks the link itself: the JavaDropbox post has it
  // and the Truckstop post (whose code is internal) has none.
  await test('a post links its project repo only when it has one', async () => {
    const page = await context.newPage();
    const repoLinks = () => page.locator('.way-back a[href^="https://github.com/"]');
    await page.goto(`${origin}/writing/two-sources-of-truth-zero-reconciliation`);
    const href = await repoLinks().getAttribute('href');
    expect(href === 'https://github.com/mevcaus/JavaDropbox', `JavaDropbox post links ${href}`);
    // The path may break after its slash (RepoLink.tsx); its name doesn't.
    for (const path of ['/writing/two-sources-of-truth-zero-reconciliation', '/']) {
      await page.goto(`${origin}${path}`);
      const named = await page
        .getByRole('link', { name: 'mevcaus/JavaDropbox on GitHub', exact: true })
        .count();
      expect(named >= 1, `${path}: no link named "mevcaus/JavaDropbox on GitHub"`);
    }
    await page.goto(`${origin}/writing/shipping-a-feature-end-to-end`);
    const count = await repoLinks().count();
    expect(count === 0, `Truckstop post has ${count} repo link(s)`);
    await page.close();
  });

  // A project with public code links its repo once, at the top of its entry
  // (Source in Projects.tsx), so a keyboard reaches it once. The section's
  // "More projects on GitHub" sits outside every entry.
  await test('each project links its repo once', async () => {
    const page = await context.newPage();
    await page.goto(`${origin}/`);
    const entries = await page.evaluate(() =>
      [...document.querySelectorAll('#projects article')].map((entry) => ({
        id: entry.id,
        repos: [...entry.querySelectorAll('a[href^="https://github.com/"]')].map((a) => a.getAttribute('href')),
      })),
    );
    const withRepo = entries.filter(({ repos }) => repos.length > 0).map(({ id }) => id);
    expect(withRepo.join() === 'javadropbox,goproxy', `projects that link a repo: ${withRepo.join(', ') || 'none'}`);
    for (const { id, repos } of entries) {
      expect(new Set(repos).size === repos.length, `${id} links ${repos.join(', ')}`);
    }
    await page.close();
  });

  // A screen reader can jump between the home page's sections by landmark,
  // and its headings list never shows the same words twice (an entry's
  // repeated labels carry its name, LabeledNote.tsx).
  await test("the home page's sections are named landmarks and its headings are unique", async () => {
    const page = await context.newPage();
    await page.goto(`${origin}/`);
    for (const name of ['Work', 'Projects', 'Writing', 'Contact']) {
      const regions = await page.getByRole('region', { name, exact: true }).count();
      expect(regions === 1, `${regions} regions named "${name}", not 1`);
    }
    const headings = await page
      .locator('main :is(h1, h2, h3, h4, h5, h6)')
      .evaluateAll((list) => list.map((heading) => (heading.textContent ?? '').replace(/\s+/g, ' ').trim()));
    const repeated = headings.filter((text, index) => headings.indexOf(text) !== index);
    expect(repeated.length === 0, `headings repeated on /: ${[...new Set(repeated)].join(', ')}`);
    await page.close();
  });

  // A Work entry's stories have the same headings as their sections in the
  // write-up it links (experience.ts says so, but the two files can't share
  // the strings: posts.ts only loads with the post). So every story label in
  // an entry with a write-up link must be a heading in that post.
  await test("Work's story labels match the headings in their write-ups", async () => {
    const page = await context.newPage();
    await page.goto(`${origin}/`);
    const entries = await page.locator('#work article').evaluateAll((articles) =>
      articles.map((article) => ({
        title: article.querySelector('h3')?.textContent ?? '',
        post: article.querySelector('.log-link a[href^="/writing/"]')?.getAttribute('href') ?? null,
        labels: [...article.querySelectorAll('.log-note h4')].map((h) => h.textContent ?? ''),
      })),
    );
    const linked = entries.filter((entry) => entry.post && entry.labels.length > 0);
    expect(linked.length > 0, 'no Work entry has both stories and a write-up link');
    for (const { title, post, labels } of linked) {
      await page.goto(`${origin}${post}`);
      const headings = await page.locator('main h2').allTextContents();
      for (const label of labels) {
        expect(headings.includes(label), `${title}'s "${label}" isn't a heading in ${post} (${headings.join(', ')})`);
      }
    }
    await page.close();
  });

  // A Work story and its section in the write-up share facts but not
  // sentences, so a reader who clicks through gets something new.
  await test("Work's stories don't copy their write-up sections", async () => {
    const RUN = 8;
    /** @param {string} text */
    const words = (text) =>
      text
        .toLowerCase()
        .replace(/[^a-z0-9' ]+/g, ' ')
        .split(/\s+/)
        .filter(Boolean);
    /** @param {string[]} list */
    const runs = (list) => new Set(list.slice(0, list.length - RUN + 1).map((_, i) => list.slice(i, i + RUN).join(' ')));
    const page = await context.newPage();
    await page.goto(`${origin}/`);
    const stories = await page.locator('#work article').evaluateAll((articles) =>
      articles.flatMap((article) => {
        const post = article.querySelector('.log-link a[href^="/writing/"]')?.getAttribute('href');
        if (!post) return [];
        return [...article.querySelectorAll('.log-note')].map((note) => ({
          post,
          label: note.querySelector('h4')?.textContent ?? '',
          text: [...note.querySelectorAll('p')].map((p) => p.textContent ?? '').join(' '),
        }));
      }),
    );
    expect(stories.length > 0, 'no Work story links to a write-up');
    for (const { post, label, text } of stories) {
      await page.goto(`${origin}${post}`);
      const section = await page.evaluate((heading) => {
        const h2 = [...document.querySelectorAll('main h2')].find((h) => h.textContent === heading);
        const parts = [];
        for (let el = h2?.nextElementSibling; el && el.tagName !== 'H2'; el = el.nextElementSibling) {
          if (el.tagName === 'P') parts.push(el.textContent ?? '');
        }
        return parts.join(' ');
      }, label);
      expect(section.length > 0, `${post} has no prose under "${label}"`);
      const inPost = runs(words(section));
      const copied = [...runs(words(text))].find((run) => inPost.has(run));
      expect(!copied, `Work's "${label}" and ${post} share the ${RUN} words "${copied}"`);
    }
    await page.close();
  });

  // The load board fork is drawn only in the Truckstop post, right under
  // its heading, so a skimmer sees the decision before the story (the Work
  // entry tells that story in words alone). check-diagrams.mjs checks its
  // shape; this checks where it's drawn.
  await test('the load board fork is drawn in the Truckstop post only, right under its heading', async () => {
    const page = await context.newPage();
    await page.goto(origin);
    const onHome = await page.locator('main svg.diagram').count();
    expect(onHome === 0, `the home page draws ${onHome} diagram(s)`);
    await page.goto(`${origin}/writing/shipping-a-feature-end-to-end`);
    const found = await page.evaluate(() => {
      const heading = [...document.querySelectorAll('main h2')].find(
        (h) => h.textContent === "The join we didn't ship",
      );
      const diagrams = [...document.querySelectorAll('main svg.diagram')];
      return {
        heading: Boolean(heading),
        count: diagrams.length,
        under: Boolean(
          heading?.nextElementSibling?.matches('svg.diagram') ||
            heading?.nextElementSibling?.querySelector('svg.diagram'),
        ),
      };
    });
    expect(found.heading, 'the post has no "The join we didn\'t ship" heading');
    expect(found.count === 1, `the post draws ${found.count} diagram(s), not 1`);
    expect(found.under, 'the diagram isn\'t the first thing under "The join we didn\'t ship"');
    await page.close();
  });

  // Each line of a project's left column (the proof, then the source) is
  // meant to fit one line of the 200px column. GoProxy's proof is 25
  // characters, which fill it exactly in a browser that rounds Plex Mono to
  // 8px a character (GitHub's headless shell), so this catches a longer one
  // there. Measured once Plex Mono has loaded: the fallback is narrower.
  await test("each line of a project's left column fits on one line", async () => {
    const page = await context.newPage();
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(origin);
    await page.evaluate(() => document.fonts.ready);
    const loaded = await page.evaluate(() => document.fonts.check('13px "IBM Plex Mono"'));
    expect(loaded, 'IBM Plex Mono never loaded');
    const lines = page.locator('#projects .log-meta p');
    const count = await lines.count();
    expect(count > 0, 'no left column lines in Projects');
    const misfits = await lines.evaluateAll((elements) =>
      elements.flatMap((line) => {
        // Only the text that shows: visually hidden text is for screen
        // readers, and runs outside its 1px box.
        const tops = new Set();
        let right = 0;
        let shown = '';
        const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          if (node.parentElement?.closest('.visually-hidden')) continue;
          shown += node.textContent;
          const range = document.createRange();
          range.selectNodeContents(node);
          for (const rect of range.getClientRects()) {
            tops.add(Math.round(rect.top));
            right = Math.max(right, rect.right);
          }
        }
        const over = right - line.getBoundingClientRect().right;
        if (tops.size > 1) return [`"${shown}" wraps to ${tops.size} lines`];
        if (over > 0.5) return [`"${shown}" runs ${over.toFixed(1)}px past its column`];
        return [];
      }),
    );
    expect(misfits.length === 0, misfits.join(', '));
    await page.close();
  });

  // The header's mark hides its text at 640px and below, and a .phone-byline
  // shows only there (both in SiteHeader.css), so check a post and /writing name
  // the author exactly once on each side of it. The home page's mark shows
  // no text while the hero's name is on screen, and shows it once the name
  // has scrolled under the sticky header.
  await test('a post and /writing name the author once at every width', async () => {
    const page = await context.newPage();
    /** @param {string} selector */
    const shown = (selector) =>
      page.evaluate((s) => (document.querySelector(s)?.getClientRects().length ?? 0) > 0, selector);
    for (const path of ['/writing/shipping-a-feature-end-to-end', '/writing']) {
      for (const width of [640, 641]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(`${origin}${path}`);
        const mark = await shown('.site-mark-text');
        const byline = await shown('.phone-byline');
        expect(mark !== byline, `${path} at ${width}px: mark text ${mark}, byline ${byline}`);
        // /writing says my job and what the posts are on both sides.
        if (path === '/writing') {
          const intro = await shown('.page-intro');
          expect(intro, `${path} at ${width}px: the intro is hidden`);
        }
      }
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(origin, { waitUntil: 'networkidle' });
    expect(!(await shown('.site-mark-text')), `the home page's mark shows text at the top, over the hero's name`);
    await page.evaluate(() => window.scrollTo({ top: 400, behavior: 'instant' }));
    const named = await page
      .waitForFunction(() => {
        const text = document.querySelector('.site-mark-text');
        return text !== null && text.getClientRects().length > 0 && getComputedStyle(text).opacity === '1';
      }, null, { timeout: 2000 })
      .then(() => true, () => false);
    expect(named, `the home page's mark doesn't show my name once the hero's name is under the header`);
    await page.close();
  });

  // A post's aside (OpenToNote) and /writing's byline say what role I want
  // near the top. A post's closing ask leaves the role out (HiringAsk's
  // roleAbove), and /writing, about one screen tall, has no closing ask, so
  // it shows the address once too. /writing and every post it lists say the
  // role once, on both sides of the 640px byline. The phrases come from
  // contact.ts, so the check follows the copy when it changes.
  await test('/writing and every post say the role once at every width', async () => {
    const role = ROLE_PHRASE.replace(/\u00a0/g, ' ');
    const page = await context.newPage();
    await page.goto(`${origin}/writing`);
    const posts = await page.$$eval('.post-row .log-title-link', (links) =>
      links.map((link) => new URL(/** @type {HTMLAnchorElement} */ (link).href).pathname),
    );
    expect(posts.length > 1, `/writing lists ${posts.length} posts`);
    for (const path of ['/writing', ...posts]) {
      for (const width of [320, 640, 641, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(`${origin}${path}`);
        const times = await page.evaluate(
          (phrase) => document.body.innerText.replace(/\u00a0/g, ' ').split(phrase).length - 1,
          role,
        );
        expect(times === 1, `${path} at ${width}px says "${role}" ${times} times`);
        if (path !== '/writing') continue;
        const emails = await page.evaluate(
          (address) => document.body.innerText.split(address).length - 1,
          EMAIL,
        );
        expect(emails === 1, `/writing at ${width}px shows ${EMAIL} ${emails} times`);
      }
    }
    await page.close();
  });

  // On the 404 the hairline above the closing ask runs as wide as the rules
  // between its rows, on both sides of the 720px log breakpoint.
  await test("the 404 ask's hairline matches the rows'", async () => {
    const page = await context.newPage();
    await page.goto(`${origin}/smoke-test-missing`);
    for (const width of [390, 720, 721, 768, 860, 861, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const edges = await page.evaluate(() => {
        const row = document.querySelector('.log-row + .log-row');
        const ask = document.querySelector('.log-row ~ .hiring-ask');
        if (!row || !ask) return null;
        const [a, b] = [row.getBoundingClientRect(), ask.getBoundingClientRect()];
        return { row: [a.left, a.right], ask: [b.left, b.right] };
      });
      expect(edges !== null, 'no row divider or ask on the 404');
      if (!edges) continue;
      const same = edges.row.every((x, i) => Math.abs(x - edges.ask[i]) < 1);
      expect(same, `${width}px: rows span ${edges.row.join(' to ')}, the ask ${edges.ask.join(' to ')}`);
    }
    await page.close();
  });

  // The form fills its column (Contact.css), so its fields end where the
  // column does. A 560px cap stopped them up to 120px short.
  await test("the contact form's fields end at the column's edge", async () => {
    const page = await context.newPage();
    await page.goto(`${origin}/`);
    await page.locator('#contact summary').click();
    for (const width of [320, 390, 720, 768, 820, 875, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const edges = await page.evaluate(() => {
        const details = document.querySelector('.contact-form');
        const field = document.querySelector('.form-textarea');
        if (!details || !field) return null;
        return [details.getBoundingClientRect().right, field.getBoundingClientRect().right];
      });
      expect(edges !== null, 'no contact form');
      if (!edges) continue;
      const apart = Math.abs(edges[0] - edges[1]);
      expect(apart < 1, `${width}px: the message field ends ${apart}px from the column's edge`);
    }
    await page.close();
  });

  // The hero's ask is one sentence set with `balance` (Hero.css). Wherever
  // it wraps, its last line is at least half as long as its longest, so
  // "in the US." never ends it alone.
  await test("the hero's ask never ends on a short line", async () => {
    const page = await context.newPage();
    await page.goto(`${origin}/`);
    let wrapped = 0;
    for (const width of [320, 360, 390, 430, 500, 641, 700, 768, 820, 834, 900, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const lines = await page.evaluate(async () => {
        await document.fonts.ready;
        const ask = document.querySelector('.hero-ask');
        if (!ask) return null;
        const text = document.createRange();
        text.selectNodeContents(ask);
        const byTop = new Map();
        for (const rect of text.getClientRects()) {
          if (!rect.width) continue;
          const top = Math.round(rect.top);
          const [left, right] = byTop.get(top) ?? [rect.left, rect.right];
          byTop.set(top, [Math.min(left, rect.left), Math.max(right, rect.right)]);
        }
        return [...byTop.values()].map(([left, right]) => right - left);
      });
      expect(lines !== null && lines.length > 0, 'no hero ask');
      if (!lines || lines.length < 2) continue;
      wrapped += 1;
      const last = lines[lines.length - 1];
      const longest = Math.max(...lines);
      expect(
        last >= longest / 2,
        `${width}px: the ask's last line is ${Math.round(last)}px of ${Math.round(longest)}px`,
      );
    }
    expect(wrapped > 0, 'the ask fit on one line at every width, so nothing was checked');
    await page.close();
  });

  /**
   * Fails unless the paragraph's last line of text reaches at least 35% across
   * its box at each width (or the selector finds nothing).
   * @param {string} selector
   * @param {number[]} widths
   * @param {string} name
   */
  async function expectFullLastLine(selector, widths, name) {
    const page = await context.newPage();
    await page.goto(`${origin}/`);
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const fill = await page.evaluate(async (selector) => {
        await document.fonts.ready;
        const paragraph = document.querySelector(selector);
        if (!paragraph) return null;
        const box = paragraph.getBoundingClientRect();
        const lineHeight = parseFloat(getComputedStyle(paragraph).lineHeight);
        const text = document.createRange();
        text.selectNodeContents(paragraph);
        // Links are taller boxes than the text around them, so a rect is on
        // the last line when its middle is.
        const last = [...text.getClientRects()].filter(
          (rect) => rect.width && rect.top + rect.height / 2 > box.bottom - lineHeight,
        );
        return (Math.max(...last.map((rect) => rect.right)) - box.left) / box.width;
      }, selector);
      expect(fill !== null, `no ${name} (${selector})`);
      if (fill === null) continue;
      expect(fill >= 0.35, `${width}px: the ${name}'s last line reaches ${Math.round(fill * 100)}% across`);
    }
    await page.close();
  }

  // The hero's proof ends on two links, and "PostgreSQL, and in Go." is held
  // together (hold() in Hero.tsx), so its last line is never "and in Go." alone. These
  // widths are where it was before the run was held, iPads in portrait among
  // them. The last line's text reaches at least 35% across the paragraph.
  await test("the hero's proof never ends on a short line", () =>
    expectFullLastLine('.hero-proof', [350, 360, 450, 460, 560, 580, 810, 820, 834, 850, 870, 890], 'proof'),
  );

  // Work's load board note holds "so we kept showing them." together
  // (experience.ts), so "showing them." never sits alone. These widths are
  // where it did before the hold, common phones and desktops among them.
  await test("Work's load board note never ends on a short line", () =>
    expectFullLastLine('#work .log-note p', [340, 390, 393, 540, 600, 1024, 1440], 'load board note'),
  );

  // A phrase held on one line (keep or hold, utils/keep.ts) can be wider
  // than a phone's line at large text. Then it must wrap at a space, never
  // between two letters of a word ("cowo / rkers"), and a held run must
  // never stick out past its paragraph. The widths include the first one
  // above the 14em release (InlineText.css), the tightest fit. The hero's
  // proof holds a run between two links, so it's checked too.
  await test("the hero's proof and Work's paragraphs never break inside a word or stick out at 24 to 32px text", async () => {
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await cdp.send('Page.enable');
    await page.goto(`${origin}/`);
    for (const fontSize of [24, 28, 32]) {
      await cdp.send('Page.setFontSizes', { fontSizes: { standard: fontSize, fixed: fontSize } });
      const widths = [...Array.from({ length: 26 }, (_, i) => 280 + i * 6), Math.ceil(14 * fontSize) + 1];
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 });
        const split = await page.evaluate(async () => {
          await document.fonts.ready;
          for (const paragraph of document.querySelectorAll('.hero-proof, #work .log-text, #work .log-note p')) {
            const edge = paragraph.getBoundingClientRect().right;
            for (const held of paragraph.querySelectorAll('.held')) {
              if (held.getBoundingClientRect().right > edge + 1) return `"${held.textContent}" (sticks out)`;
            }
            const walker = document.createTreeWalker(paragraph, NodeFilter.SHOW_TEXT);
            for (let node = walker.nextNode(); node; node = walker.nextNode()) {
              const text = /** @type {Text} */ (node).data;
              let previousTop = null;
              for (let i = 0; i < text.length; i++) {
                if (!/[\p{L}\p{N}]/u.test(text[i])) {
                  previousTop = null;
                  continue;
                }
                const range = document.createRange();
                range.setStart(node, i);
                range.setEnd(node, i + 1);
                const top = range.getClientRects()[0]?.top ?? null;
                if (previousTop !== null && top !== null && top - previousTop > 4) {
                  return `"${text.slice(Math.max(0, i - 12), i)} / ${text.slice(i, i + 12)}"`;
                }
                previousTop = top;
              }
            }
          }
          return null;
        });
        expect(split === null, `${width}px with ${fontSize}px text: the hero or Work breaks inside a word at ${split}`);
      }
    }
    await page.close();
  });

  // A recruiter should see the role I want and my email without scrolling.
  // Each size is a window as the browser leaves it, under its toolbars, or
  // a phone's whole screen on its side. Where the button can't fit, the
  // ask's first line must. Safari on an iPhone on its side (about 750x340)
  // shows only the proof, so it isn't here.
  await test("the hero's ask and email are on the first screen", async () => {
    /** @type {{ name: string, width: number, height: number, fontSize?: number, needs: 'email' | 'ask' }[]} */
    const windows = [
      { name: 'a 1366x768 laptop in Chrome', width: 1366, height: 657, needs: 'email' },
      { name: 'a 1280x800 laptop in Chrome', width: 1280, height: 689, needs: 'email' },
      // Desktop type, with the short window's spacing (Hero.css).
      { name: 'a 1280x720 laptop at 125% in Chrome', width: 1024, height: 443, needs: 'email' },
      { name: 'a 1366x768 laptop at 125% in Chrome', width: 1093, height: 490, needs: 'email' },
      { name: 'an iPhone in Safari', width: 390, height: 664, needs: 'email' },
      { name: 'a 360px Android phone in Chrome', width: 360, height: 648, needs: 'email' },
      // Its header and hero are tighter, and "Now" is hidden (Hero.css).
      { name: 'an iPhone SE in Safari', width: 375, height: 548, needs: 'email' },
      // Phones on their side take the phone's type (tokens.css). 844x390
      // has 5px to spare.
      { name: "an iPhone 14's whole screen, sideways", width: 844, height: 390, needs: 'email' },
      { name: "an iPhone 14 Pro Max's whole screen, sideways", width: 932, height: 430, needs: 'email' },
      { name: 'a Pixel in Chrome, sideways', width: 915, height: 340, needs: 'ask' },
      // Chrome's "Very large" text. The short window takes the phone's type
      // too; on the taller one the button ends at 802px in GitHub's browser.
      { name: 'a 1366x768 laptop in Chrome', width: 1366, height: 657, fontSize: 24, needs: 'email' },
      { name: 'a 1440x900 Mac in Chrome', width: 1440, height: 790, fontSize: 24, needs: 'ask' },
    ];
    for (const { name, width, height, fontSize, needs } of windows) {
      const page = await context.newPage();
      if (fontSize) {
        const cdp = await page.context().newCDPSession(page);
        await cdp.send('Page.enable');
        await cdp.send('Page.setFontSizes', { fontSizes: { standard: fontSize, fixed: fontSize - 4 } });
      }
      await page.setViewportSize({ width, height });
      await page.goto(origin);
      const bottom = await page.evaluate(async (needs) => {
        await document.fonts.ready;
        if (needs === 'email') {
          const email = document.querySelector('.hero-email');
          return email?.getClientRects().length ? email.getBoundingClientRect().bottom : null;
        }
        const ask = document.querySelector('.hero-ask');
        if (!ask) return null;
        const text = document.createRange();
        text.selectNodeContents(ask);
        return [...text.getClientRects()].find((rect) => rect.width)?.bottom ?? null;
      }, needs);
      const what = needs === 'email' ? 'email button' : "ask's first line";
      expect(
        bottom !== null && bottom <= height,
        `${name} (${width}x${height}${fontSize ? `, ${fontSize}px text` : ''}): the hero's ${what} ` +
          (bottom === null ? 'is hidden or missing' : `ends at ${Math.round(bottom)}px`),
      );
      await page.close();
    }
  });

  // With Chrome's "Very large" text (24px, fixed 20px), the width queries
  // are in em (tokens.css) and the label column in rem, so a label never
  // runs into the text beside it and the header's links stay one row.
  await test('with very large default text, labels stay in their column', async () => {
    const page = await context.newPage();
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Page.enable');
    await cdp.send('Page.setFontSizes', { fontSizes: { standard: 24, fixed: 20 } });
    let grids = 0;
    // The 404 for its labeled closing ask (NotFound's Contact row).
    const paths = ['/', '/writing', '/writing/two-sources-of-truth-zero-reconciliation', '/smoke-test-missing'];
    for (const path of paths) {
      await page.goto(`${origin}${path}`);
      for (const width of [768, 1024, 1280, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        const found = await page.evaluate(async () => {
          await document.fonts.ready;
          const over = [];
          let twoColumns = 0;
          for (const grid of document.querySelectorAll('.log-row, .stack, .post-header, .hiring-ask-row')) {
            const tracks = getComputedStyle(grid).gridTemplateColumns.split(' ');
            if (getComputedStyle(grid).display !== 'grid' || tracks.length !== 2) continue;
            twoColumns += 1;
            const edge = grid.getBoundingClientRect().left + parseFloat(tracks[0]);
            // A .stack-line is display: contents, so its dt and dd are the items.
            const items = [...grid.children].flatMap((child) =>
              getComputedStyle(child).display === 'contents' ? [...child.children] : [child],
            );
            for (const item of items) {
              const box = item.getBoundingClientRect();
              // Only items in the label column: not the body's, and not one
              // that spans both (the stack list inside its row).
              if (!box.width || box.left >= edge || box.right > edge + 1) continue;
              // Text a reader sees: a .visually-hidden span's text still lays
              // out past its clipped 1px box.
              const walker = document.createTreeWalker(item, NodeFilter.SHOW_TEXT);
              for (let node = walker.nextNode(); node; node = walker.nextNode()) {
                if (node.parentElement?.closest('.visually-hidden')) continue;
                const text = document.createRange();
                text.selectNodeContents(node);
                const right = Math.max(...[...text.getClientRects()].map((rect) => rect.right));
                if (right > edge + 1) over.push(`"${node.textContent?.trim()}" by ${Math.round(right - edge)}px`);
              }
            }
          }
          const tops = new Set(
            [...document.querySelectorAll('.site-nav a')]
              .filter((link) => link.getClientRects().length)
              .flatMap((link) => {
                const text = document.createRange();
                text.selectNodeContents(link);
                return [...text.getClientRects()].map((rect) => Math.round(rect.top));
              }),
          );
          return { over, twoColumns, navRows: tops.size };
        });
        grids += found.twoColumns;
        expect(found.over.length === 0, `${path} at ${width}px: ${found.over.join(', ')} past the label column`);
        expect(found.navRows === 1, `${path} at ${width}px: the header's links take ${found.navRows} rows`);
      }
    }
    expect(grids > 0, 'no page had two columns at very large text, so nothing was checked');
    await page.close();
  });

  // Each small link in a post's date column grows its tap area past its
  // line with ::after (WritingPost.css). Measure those boxes, not the text.
  const asideTapAreas = () =>
    [...document.querySelectorAll('.post-aside .meta-link')].map((link) => {
      const box = link.getBoundingClientRect();
      const after = getComputedStyle(link, '::after');
      return {
        name: link.textContent ?? '',
        top: box.top + parseFloat(after.top),
        bottom: box.bottom - parseFloat(after.bottom),
        left: box.left + parseFloat(after.left),
        right: box.right - parseFloat(after.right),
      };
    });

  // On wide screens a post's date column hangs beside the body (see
  // WritingPost.css), which is safe only while it ends above the first code
  // box or route, since those run the full width. Its links' tap areas
  // reach past their lines, so they count too.
  await test("a post's date column clears the first full-width block", async () => {
    const page = await context.newPage();
    await page.setViewportSize({ width: 1440, height: 900 });
    for (const post of paths.filter((path) => path.startsWith('/writing/'))) {
      await page.goto(`${origin}${post}`);
      const gap = await page.evaluate(`(() => {
        const areas = (${asideTapAreas})();
        const aside = document.querySelector('.post-aside > :last-child');
        const wide = document.querySelector('.post-body > :is(.post-code, .post-route)');
        if (!aside || !wide) return Infinity;
        return wide.getBoundingClientRect().top -
          Math.max(aside.getBoundingClientRect().bottom, ...areas.map((area) => area.bottom));
      })()`);
      expect(gap >= 24, `${post}: date column ends ${gap}px above the first full-width block`);
    }
    await page.close();
  });

  // A post with 3 or more sections lists them at its top (PostContents):
  // every h2 in the body but the update (the date column's "Updated" link
  // goes there), in order, and nothing else, at every width. On
  // wide screens its label sits in the date column, which hangs down beside
  // the dek, so the label must start below that column's last line and its
  // links' tap areas, at 16 and 24px text (24px text moves the two columns
  // to 1080px). On phones it follows that column in the page's flow, where
  // the email's tap area may reach down beside the label (not a link).
  await test('a long post lists its sections and clears the date column', async () => {
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await cdp.send('Page.enable');
    let shown = 0;
    for (const fontSize of [16, 24]) {
      await cdp.send('Page.setFontSizes', { fontSizes: { standard: fontSize, fixed: fontSize } });
      for (const width of [1920, 1440, 1080, 861, 860, 760, 721, 390]) {
        await page.setViewportSize({ width, height: 900 });
        for (const post of paths.filter((path) => path.startsWith('/writing/'))) {
          await page.goto(`${origin}${post}`);
          const found = await page.evaluate(async () => {
            await document.fonts.ready;
            const headings = [...document.querySelectorAll('.post-body h2:not([id^="update-"])')].map((h) => `#${h.id}`);
            const nav = document.querySelector('.post-contents');
            const label = nav?.querySelector('.post-contents-title');
            if (!nav || !label) return { headings, links: null, shown: false, wide: false, gap: 0 };
            const links = [...nav.querySelectorAll('a')].map((a) => a.getAttribute('href') ?? '');
            // The date column's lines and the tap areas that grow below them.
            const ends = [...document.querySelectorAll('.post-aside :is(p, .meta-link, .text-link--inline)')].map((el) => {
              const box = el.getBoundingClientRect();
              const after = getComputedStyle(el, '::after').bottom;
              return box.bottom - (after.endsWith('px') ? parseFloat(after) : 0);
            });
            return {
              headings,
              links,
              shown: getComputedStyle(nav).display !== 'none',
              wide: getComputedStyle(document.querySelector('.post-header') ?? nav).display === 'grid',
              gap: label.getBoundingClientRect().top - Math.max(...ends),
            };
          });
          const name = `${post} at ${width}px, ${fontSize}px text`;
          if (found.headings.length < 3) {
            expect(found.links === null, `${name}: ${found.headings.length} sections, and a list of them`);
            continue;
          }
          expect(found.links?.join(' ') === found.headings.join(' '), `${name}: lists ${found.links?.join(' ')}, has ${found.headings.join(' ')}`);
          expect(found.shown, `${name}: the list is hidden`);
          if (!found.shown || !found.wide) continue;
          shown += 1;
          expect(found.gap >= 16, `${name}: the list's label starts ${found.gap}px below the date column`);
        }
      }
    }
    expect(shown > 0, 'no page showed a list beside the date column, so the hang was not checked');
    await page.close();
  });

  // Each section heading's words link to the section itself
  // (PostBlocks.tsx), and the "#" its link shows on hover and focus has
  // empty alt text, so a screen reader names the heading and its link by
  // the heading's words alone, at a width that draws the "#" and one that
  // doesn't. Names come from Chromium's accessibility tree, which counts
  // CSS generated content.
  await test("a post's section headings link to themselves and keep their names", async () => {
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    let checked = 0;
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 900 });
      for (const post of paths.filter((path) => path.startsWith('/writing/'))) {
        await page.goto(`${origin}${post}`);
        const headings = await page.$$eval('.post-body h2', (h2s) =>
          h2s.map((h2) => ({
            id: h2.id,
            text: h2.textContent ?? '',
            links: [...h2.querySelectorAll('a')].map((a) => a.getAttribute('href')),
          })),
        );
        expect(headings.length > 0, `${post}: no section headings`);
        const { root } = await cdp.send('DOM.getDocument', { depth: 0 });
        /** @param {string} role */
        const names = async (role) =>
          (await cdp.send('Accessibility.queryAXTree', { nodeId: root.nodeId, role })).nodes.map((node) => String(node.name?.value ?? ''));
        const headingNames = await names('heading');
        const linkNames = await names('link');
        for (const { id, text, links } of headings) {
          const name = `${post} at ${width}px, "${text}"`;
          expect(links.length === 1 && links[0] === `#${id}`, `${name}: links ${links.join(', ') || 'nowhere'}, not #${id}`);
          expect(headingNames.includes(text), `${name}: no heading named exactly that (${headingNames.filter((n) => n.includes(text)).join(' | ')})`);
          expect(linkNames.includes(text), `${name}: no link named exactly that (${linkNames.filter((n) => n.includes(text)).join(' | ')})`);
          checked += 1;
        }
      }
    }
    expect(checked > 0, 'no section heading was checked');
    await page.close();
  });

  // A post's title, dek, and body end at one edge (WritingPost.css), so a
  // long title wraps there instead of running past the dek. Measures the
  // title's text lines, since its box is capped whether or not they fit.
  await test("a post's title ends where its dek does", async () => {
    const page = await context.newPage();
    for (const width of [1440, 861, 721, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      for (const post of paths.filter((path) => path.startsWith('/writing/'))) {
        await page.goto(`${origin}${post}`);
        const edges = await page.evaluate(async () => {
          await document.fonts.ready;
          const title = document.querySelector('.post-title');
          const dek = document.querySelector('.post-dek');
          if (!title || !dek) return null;
          const text = document.createRange();
          text.selectNodeContents(title);
          const lines = [...text.getClientRects()];
          if (!lines.length) return null;
          return {
            text: Math.max(...lines.map((line) => line.right)),
            box: title.getBoundingClientRect().right,
            dek: dek.getBoundingClientRect().right,
          };
        });
        expect(edges !== null, `${post} at ${width}px: no title text or dek`);
        if (!edges) continue;
        const over = edges.text - edges.dek;
        expect(over <= 0.5, `${post} at ${width}px: the title ends ${over}px past its dek`);
        // A cap narrower than the dek would pass the check above and wrap
        // titles early, so the boxes share an edge too.
        const apart = Math.abs(edges.box - edges.dek);
        expect(apart < 0.5, `${post} at ${width}px: the title's box ends ${apart}px from its dek's`);
      }
    }
    await page.close();
  });

  // "Updated" sits between the date and the repo, so on touch screens its
  // area grows up and the repo's grows down (WritingPost.css). Each must be
  // 44px tall and neither may cover the other, at both widths.
  await test("a post's date column links have their own 44px tap areas", async () => {
    // hasTouch gives (pointer: coarse), the 44px areas' gate.
    const touch = await browser.newContext({ hasTouch: true });
    try {
      const page = await touch.newPage();
      for (const width of [1440, 390, 320]) {
        await page.setViewportSize({ width, height: 900 });
        for (const post of paths.filter((path) => path.startsWith('/writing/'))) {
          await page.goto(`${origin}${post}`);
          const areas = await page.evaluate(`(${asideTapAreas})()`);
          for (const [i, a] of areas.entries()) {
            const height = a.bottom - a.top;
            // NaN (an inset that isn't a length) fails here instead of passing.
            expect(height >= 43.5, `${post} at ${width}px: ${a.name} is ${height}px tall`);
            for (const b of areas.slice(i + 1)) {
              // Stacked, or side by side on one line ("Updated" and the repo
              // share a line where the column has room).
              const apart =
                a.bottom <= b.top + 0.5 || b.bottom <= a.top + 0.5 ||
                a.right <= b.left + 0.5 || b.right <= a.left + 0.5;
              expect(apart, `${post} at ${width}px: ${a.name} and ${b.name} overlap`);
            }
          }
        }
      }
    } finally {
      await touch.close();
    }
  });

  // With a mouse, the date column's links are only their words, so
  // pointing at the date above them or the note's first line below them
  // finds no link (WritingPost.css).
  await test("with a mouse a post's date and note aren't part of its links", async () => {
    const page = await context.newPage();
    for (const width of [1440, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      for (const post of paths.filter((path) => path.startsWith('/writing/'))) {
        await page.goto(`${origin}${post}`);
        const hits = await page.evaluate(() => {
          if (!document.querySelector('.post-meta-links .meta-link')) return [];
          const date = /** @type {Element} */ (document.querySelector('.post-meta > time'));
          const note = /** @type {Element} */ (document.querySelector('.post-aside .open-note'));
          const first = document.createRange();
          const text = /** @type {Text} */ (document.createTreeWalker(note, NodeFilter.SHOW_TEXT).nextNode());
          first.setStart(text, 0);
          first.setEnd(text, 1);
          return [['the date', date.getBoundingClientRect()], ["the note's first line", first.getBoundingClientRect()]]
            .map(([name, box]) => {
              const at = /** @type {DOMRect} */ (box);
              const hit = document.elementFromPoint(at.left + at.width / 2, at.top + at.height / 2);
              return [name, hit?.closest('a')?.textContent ?? ''];
            })
            .filter(([, link]) => link !== '');
        });
        expect(hits.length === 0, `${post} at ${width}px: ${hits.map(([name, link]) => `${name} is in "${link}"`).join(', ')}`);
      }
    }
    await page.close();
  });

  // A link to a spot in the same post (the "Updated" line) must land on
  // something, and a shared link to that spot must open there (the post
  // renders after the browser looks for the id, so useHashScroll jumps).
  await test("a post's #links point at ids on the page, and open there", async () => {
    const page = await context.newPage();
    await page.setViewportSize({ width: 390, height: 844 });
    for (const post of paths.filter((path) => path.startsWith('/writing/'))) {
      await page.goto(`${origin}${post}`);
      const hashes = await page.evaluate(() =>
        [...new Set([...document.querySelectorAll('.post a[href^="#"]')].map((link) => link.getAttribute('href') ?? ''))],
      );
      for (const hash of hashes) {
        const fresh = await context.newPage();
        await fresh.setViewportSize({ width: 390, height: 844 });
        await fresh.goto(`${origin}${post}${hash}`);
        const id = hash.slice(1);
        const landed = await fresh
          .waitForFunction((target) => {
            const at = document.getElementById(target)?.getBoundingClientRect().top;
            return at !== undefined && at >= 0 && at < 100;
          }, id, { timeout: 600 })
          .then(() => true, () => false);
        const at = await fresh.evaluate((target) => document.getElementById(target)?.getBoundingClientRect().top ?? null, id);
        expect(at !== null, `${post}: no target for ${hash}`);
        expect(landed, `${post}${hash} has its target at ${at}px 600ms after load`);
        await fresh.close();
      }
    }
    await page.close();
  });

  // Links on the home page to an entry (the hero's stacks, Work's link to
  // the support assistant) must leave its heading
  // below the window's edge, not under it. A section's first row has no
  // padding above it, so it relies on scroll-margin-top (log.css).
  await test('home page links to an entry leave its heading in view', async () => {
    const page = await context.newPage();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(origin, { waitUntil: 'networkidle' });
    const hrefs = await page.evaluate(() =>
      [...new Set([...document.querySelectorAll('main a[href^="#"]')].map((a) => a.getAttribute('href') ?? ''))].filter(
        (href) => document.getElementById(href.slice(1))?.matches('.log-row'),
      ),
    );
    expect(hrefs.includes('#javadropbox') && hrefs.includes('#encore'), `entry links found: ${hrefs.join(', ')}`);
    for (const href of hrefs) {
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      await page.locator(`main a[href="${href}"]`).first().click();
      const moved = await page
        .waitForFunction(() => window.scrollY > 0, null, { timeout: 2000 })
        .then(() => true, () => false);
      expect(moved, `${href}: the page didn't move`);
      const top = await page.evaluate((id) => document.getElementById(id)?.querySelector('h3')?.getBoundingClientRect().top ?? null, href.slice(1));
      expect(top !== null && top >= 16 && top < 120, `${href} leaves its heading at ${top}px`);
    }
    await page.close();
  });

  // Code lines wrap only at the break points scripts/highlight.mjs picks,
  // and which ones count depends on the width (WritingPost.css), so check
  // that none runs past its box at any even width from 320 to 860px (wider
  // screens give the box more room). Code also follows the browser's
  // default font size, so check smaller and larger defaults too, every
  // 6px. Name the first character past the box's content edge. Spaces
  // don't count: a soft wrap hangs them there.
  await test('code lines fit their box from 320px up, at 12 to 24px text', async () => {
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await cdp.send('Page.enable');
    for (const fontSize of [16, 12, 20, 24]) {
      await cdp.send('Page.setFontSizes', { fontSizes: { standard: fontSize, fixed: fontSize } });
      for (const post of paths.filter((path) => path.startsWith('/writing/'))) {
        await page.goto(`${origin}${post}`);
        await page.evaluate(() => document.fonts.ready);
        for (let width = 320; width <= 860; width += fontSize === 16 ? 2 : 6) {
          await page.setViewportSize({ width, height: 900 });
          const cut = await page.evaluate(() => {
            const range = document.createRange();
            for (const pre of document.querySelectorAll('.post-code pre')) {
              const edge =
                pre.getBoundingClientRect().left + pre.clientWidth - parseFloat(getComputedStyle(pre).paddingRight);
              const walker = document.createTreeWalker(pre, NodeFilter.SHOW_TEXT);
              for (let node = walker.nextNode(); node; node = walker.nextNode()) {
                const text = /** @type {Text} */ (node).data;
                for (let i = 0; i < text.length; i++) {
                  if (/\s/.test(text[i])) continue;
                  range.setStart(node, i);
                  range.setEnd(node, i + 1);
                  const right = Math.max(...[...range.getClientRects()].map((rect) => rect.right));
                  if (right <= edge + 0.5) continue;
                  const line = node.parentElement?.closest('.line')?.textContent?.trim() ?? text;
                  return `"${text[i]}" in "${line}" ends ${Math.round(right - edge)}px past the box`;
                }
              }
            }
            return null;
          });
          expect(cut === null, `${post} at ${width}px with ${fontSize}px text: ${cut}`);
        }
      }
    }
    await page.close();
  });

  // A folded phone is 280px wide, and a reader may set a larger default
  // font size. No page may scroll sideways then: long names in the prose
  // break as a last resort (InlineText.tsx), the hero's, /writing's, and
  // Contact's email break after the @ (EmailLink.tsx), a repo's path after
  // its slash, and a post note's Copy wraps under its address
  // (OpenToNote.css).
  // Name the innermost element past the edge.
  await test('no page scrolls sideways from 280 to 430px at 16 to 24px text, or from 320px at 32px', async () => {
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    for (const fontSize of [16, 20, 24, 32]) {
      await cdp.send('Page.setFontSizes', { fontSizes: { standard: fontSize, fixed: fontSize } });
      for (const path of paths) {
        await page.goto(`${origin}${path}`);
        await page.evaluate(() => document.fonts.ready);
        // 32px is 200% text, as Android's text scaling sets it. Code in
        // posts fits from 320px up (the code test), so start there.
        for (let width = fontSize === 32 ? 320 : 280; width <= 430; width += 6) {
          await page.setViewportSize({ width, height: 900 });
          const past = await page.evaluate(() => {
            const edge = document.documentElement.clientWidth;
            if (document.documentElement.scrollWidth <= edge) return null;
            const over = [...document.body.querySelectorAll('*')].filter(
              (el) => el.getBoundingClientRect().right > edge + 0.5,
            );
            const last = over.filter((el) => !over.some((other) => other !== el && el.contains(other))).pop();
            if (!last) return `${document.documentElement.scrollWidth}px wide, no element past the edge`;
            return `${last.tagName.toLowerCase()} "${last.textContent?.trim().slice(0, 30)}"`;
          });
          expect(past === null, `${path} at ${width}px with ${fontSize}px text scrolls sideways: ${past}`);
        }
      }
    }
    await page.close();
  });

  // Text can also grow through the page's root size (some phone text
  // settings, a reader extension), which media queries in em don't follow.
  // The header's narrow rules are container queries in rem (SiteHeader.css),
  // so the theme toggle stays on screen then too.
  await test('the header keeps the toggle on screen with the root text at 110 to 150%', async () => {
    const page = await context.newPage();
    for (const path of ['/', '/writing', '/writing/shipping-a-feature-end-to-end']) {
      // Up to 560px: at 150% the one-row compact header runs that wide.
      for (const width of [320, 360, 375, 390, 412, 430, 480, 560]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(`${origin}${path}`, { waitUntil: 'networkidle' });
        for (const scale of [110, 120, 130, 150]) {
          const result = await page.evaluate(async (percent) => {
            document.documentElement.style.fontSize = `${percent}%`;
            await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
            const toggle = document.querySelector('.site-header .theme-toggle');
            const edge = document.documentElement.clientWidth;
            const header = document.querySelector('.site-header');
            return {
              right: toggle ? Math.round(toggle.getBoundingClientRect().right) : -1,
              edge,
              wide: header ? Math.round(header.scrollWidth) : -1,
            };
          }, scale);
          expect(result.right > 0 && result.right <= result.edge, `${path} at ${width}px, ${scale}% root text: the toggle ends at ${result.right} of ${result.edge}px`);
          expect(result.wide <= result.edge, `${path} at ${width}px, ${scale}% root text: the header is ${result.wide}px wide`);
        }
      }
    }
    await page.close();
  });

  // Code blocks are tab stops only while they scroll (useScrollStops): none
  // at default text settings, and each one that scrolls once the code is
  // forced larger, as a minimum font size would. A stop is a group named by
  // its caption; a block with no stop has neither, since its figure's
  // caption already names it.
  await test('code blocks are tab stops only when they scroll', async () => {
    const page = await context.newPage();
    await page.setViewportSize({ width: 320, height: 800 });
    for (const post of paths.filter((path) => path.startsWith('/writing/'))) {
      await page.goto(`${origin}${post}`, { waitUntil: 'networkidle' });
      await waitForReact(page);
      const stops = () =>
        page.evaluate(() =>
          [...document.querySelectorAll('.post-code pre')].map((pre) => {
            const caption = pre.closest('figure')?.querySelector('figcaption')?.id;
            return {
              scrolls: pre.scrollWidth > pre.clientWidth,
              stop: pre.getAttribute('tabindex') === '0',
              named: pre.getAttribute('role') === 'group' && pre.getAttribute('aria-labelledby') === caption,
              bare: !pre.hasAttribute('role') && !pre.hasAttribute('aria-labelledby'),
            };
          })
        );
      const plain = await stops();
      expect(plain.every((b) => !b.scrolls && !b.stop && b.bare), `${post} at default size: ${JSON.stringify(plain)}`);
      if (plain.length === 0) continue;
      await page.addStyleTag({ content: '.post-code pre { font-size: 20px !important; }' });
      await page
        .waitForFunction(() => document.querySelector('.post-code pre[tabindex="0"]') !== null, null, { timeout: 2000 })
        .catch(() => {});
      const large = await stops();
      expect(large.some((b) => b.scrolls), `${post}: no block scrolls at 20px, so this check proves nothing`);
      expect(
        large.every((b) => b.scrolls === b.stop && (b.stop ? b.named : b.bare)),
        `${post} at 20px: ${JSON.stringify(large)}`,
      );
    }
    await page.close();
  });

  // A block can start to scroll without changing size (text spacing from an
  // extension, say), which the ResizeObserver never sees, so useScrollStops
  // checks again on every Tab press. A wide absolute ::after inside one block
  // adds scroll width without moving anything (headless Chromium hides
  // scrollbars, so the box keeps its height). Then the guard: a focused block
  // that stops scrolling keeps its stop until focus leaves it.
  await test('a block that starts to scroll is a stop by the next Tab', async () => {
    const page = await context.newPage();
    await page.setViewportSize({ width: 390, height: 800 });
    let checked = false;
    for (const post of paths.filter((path) => path.startsWith('/writing/'))) {
      await page.goto(`${origin}${post}`, { waitUntil: 'networkidle' });
      await waitForReact(page);
      await page.evaluate(() => document.fonts.ready);
      const block = page.locator('.post-code pre').first();
      if ((await block.count()) === 0) continue;
      checked = true;
      const state = () =>
        block.evaluate((pre) => ({
          scrolls: pre.scrollWidth > pre.clientWidth,
          stop: pre.getAttribute('tabindex') === '0',
          focused: document.activeElement === pre,
        }));
      // Two frames, so a ResizeObserver callback would have run by then.
      const settle = () =>
        page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
      const height = await block.evaluate((pre) => pre.getBoundingClientRect().height);
      await page.addStyleTag({
        content:
          '[data-smoke-wide] { position: relative; } [data-smoke-wide]::after { content: ""; position: absolute; top: 0; left: 0; width: 200vw; height: 1px; }',
      });
      await block.evaluate((pre) => pre.setAttribute('data-smoke-wide', ''));
      await settle();
      const wide = await state();
      const moved = (await block.evaluate((pre) => pre.getBoundingClientRect().height)) !== height;
      expect(wide.scrolls && !moved, `${post}: the wide ::after didn't add scroll alone (${JSON.stringify(wide)}, height moved: ${moved}), so this check proves nothing`);
      expect(!wide.stop, `${post}: a stop before any Tab, so the Tab check proves nothing`);
      await page.keyboard.press('Tab');
      const tabbed = await state();
      expect(tabbed.stop, `${post}: still not a stop after Tab: ${JSON.stringify(tabbed)}`);

      await block.focus();
      await block.evaluate((pre) => pre.removeAttribute('data-smoke-wide'));
      // A width change makes the ResizeObserver check every block.
      await page.setViewportSize({ width: 388, height: 800 });
      await settle();
      const held = await state();
      expect(!held.scrolls && held.stop && held.focused, `${post}: the focused block lost its stop: ${JSON.stringify(held)}`);
      await block.evaluate((pre) => pre.blur());
      await page.keyboard.press('Tab');
      const left = await state();
      expect(!left.stop, `${post}: still a stop after focus left and it stopped scrolling: ${JSON.stringify(left)}`);
      break;
    }
    expect(checked, 'no post has a code block, so this check proves nothing');
    await page.close();
  });

  // "Read next" moves from one post to another without unmounting the post
  // page, so useScrollStops has to check the new post's blocks too (its slug
  // dependency). Rendered in the browser, Shiki's blocks arrive as stops.
  await test('code blocks reached by "Read next" are stops only when they scroll', async () => {
    const page = await context.newPage();
    await page.setViewportSize({ width: 390, height: 800 });
    let checked = false;
    for (const post of paths.filter((path) => path.startsWith('/writing/'))) {
      await page.goto(`${origin}${post}`, { waitUntil: 'networkidle' });
      await waitForReact(page);
      const next = page.locator('.way-back a', { hasText: /^Read next/ });
      if ((await next.count()) === 0) continue;
      const href = await next.getAttribute('href');
      if (href === null) continue;
      const title = await onlyH1(page);
      await next.click();
      await page.waitForURL(`${origin}${href}`);
      await page.waitForFunction((old) => document.querySelector('h1')?.textContent?.trim() !== old, title, {
        timeout: 2000,
      });
      if ((await page.locator('.post-code pre').count()) === 0) continue;
      checked = true;
      await page
        .waitForFunction(() => document.querySelector('.post-code pre[tabindex="0"]') === null, null, { timeout: 2000 })
        .catch(() => {});
      // A block with no stop has no name of its own either, since its
      // figure's caption already names it (useScrollStops).
      const blocks = await page.locator('.post-code pre').evaluateAll((pres) =>
        pres.map((pre) => ({
          scrolls: pre.scrollWidth > pre.clientWidth,
          stop: pre.getAttribute('tabindex') === '0',
          bare: !pre.hasAttribute('role') && !pre.hasAttribute('aria-labelledby'),
        }))
      );
      expect(blocks.every((b) => !b.scrolls && !b.stop && b.bare), `${post} to ${href}: ${JSON.stringify(blocks)}`);
    }
    expect(checked, 'no "Read next" link leads to a post with code, so this check proves nothing');
    await page.close();
  });

  // The copy button says "Copied" for 2 seconds after the latest click, so
  // a second click doesn't flip it back while someone is still reading it.
  // Its status text changes on every copy, since a live region is only
  // read out again when its text changes.
  await test('a second copy restarts the "Copied" timer', async () => {
    const clip = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
    const page = await clip.newPage();
    await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
    await waitForReact(page);
    const button = page.locator('#contact button.js-only');
    await button.click();
    // The label changes after the clipboard write resolves, so wait for it.
    const copied = await button
      .filter({ hasText: /^Copied$/ })
      .waitFor({ timeout: 1000 })
      .then(() => true, () => false);
    expect(copied, `the first click says "${await button.textContent()}"`);
    const pasted = await page.evaluate(() => navigator.clipboard.readText());
    const mailto = await page.locator('#contact a[href^="mailto:"]').first().getAttribute('href');
    expect(`mailto:${pasted}` === mailto, `copied "${pasted}", the email link is ${mailto}`);
    // The Copy button's own status (a span), not the form's (a p).
    const status = page.locator('#contact span[role="status"]');
    const firstStatus = await status.textContent();
    await page.waitForTimeout(1500);
    await button.click();
    await page.waitForTimeout(1000);
    const label = await button.textContent();
    expect(label === 'Copied', `1s after a second click it says "${label}"`);
    const secondStatus = await status.textContent();
    expect(
      secondStatus !== firstStatus && secondStatus?.trim() === firstStatus?.trim(),
      `the status went from "${firstStatus}" to "${secondStatus}"`
    );
    await clip.close();
  });

  // In-app browsers (a link in a LinkedIn message opens one) often refuse
  // the Clipboard API or leave it out. Copy then selects the address and
  // uses the older copy command: it says "Copied", the clipboard holds the
  // address as plain text, and nothing is left selected. The test reads and
  // clears the clipboard through the API the page can no longer see.
  /** @typedef {Window & typeof globalThis & { smokeClipboard: Clipboard }} SmokeWindow */
  await test('a refused or missing Clipboard API still copies the address', async () => {
    for (const missing of [false, true]) {
      const how = missing ? 'a missing' : 'a refused';
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        permissions: ['clipboard-read', 'clipboard-write'],
      });
      await context.addInitScript((leaveOut) => {
        const clipboard = navigator.clipboard;
        Object.defineProperty(window, 'smokeClipboard', { value: clipboard });
        if (leaveOut) Object.defineProperty(Navigator.prototype, 'clipboard', { get: () => undefined });
        else clipboard.writeText = () => Promise.reject(new Error('denied'));
      }, missing);
      const page = await context.newPage();
      await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
      await waitForReact(page);
      for (const place of ['.hero-email', '.contact-email']) {
        // Cleared first, so each place proves its own copy. The test uses
        // the clipboard the init script saved, out of the page's sight, and
        // write(), which the refused case leaves alone.
        await page.evaluate(() =>
          (/** @type {SmokeWindow} */ (window)).smokeClipboard.write([
            new ClipboardItem({ 'text/plain': new Blob(['cleared'], { type: 'text/plain' }) }),
          ])
        );
        const button = page.locator(`${place} button.js-only`);
        await button.click();
        const copied = await button
          .filter({ hasText: /^Copied$/ })
          .waitFor({ timeout: 1000 })
          .then(() => true, () => false);
        expect(copied, `${place}: with ${how} Clipboard API it says "${await button.textContent()}"`);
        const { pasted, types } = await page.evaluate(async () => {
          const clip = (/** @type {SmokeWindow} */ (window)).smokeClipboard;
          const items = await clip.read();
          return { pasted: await clip.readText(), types: items.flatMap((item) => [...item.types]) };
        });
        expect(pasted === 'mev@mevcaus.dev', `${place}: with ${how} Clipboard API the copy put "${pasted}" on the clipboard`);
        expect(!types.includes('text/html'), `${place}: with ${how} Clipboard API the copy held ${types.join(', ')}`);
        const selected = await page.evaluate(() => window.getSelection()?.toString() ?? '');
        expect(selected === '', `${place}: "${selected}" is still selected after the copy`);
      }
      await context.close();
    }
  });

  // When both the Clipboard API and the copy command refuse, Copy says
  // "Failed". In the hero and in Contact, the address is then selected, so
  // Ctrl+C copies it as plain text (checked by pressing it), and the
  // status says the address. At 721px, the narrowest width with two
  // columns, the wider word must not move the hero's links.
  await test('a failed copy selects the address', async () => {
    const denied = await browser.newContext({
      viewport: { width: 721, height: 900 },
      permissions: ['clipboard-read', 'clipboard-write'],
    });
    await denied.addInitScript(() => {
      navigator.clipboard.writeText = () => Promise.reject(new Error('denied'));
      // Only the page's own command refuses; Ctrl+C below still copies.
      document.execCommand = () => false;
    });
    const page = await denied.newPage();
    const resume = page.locator('.hero-actions a[href$=".pdf"]');
    // Every place with a Copy: the home page's hero and Contact, and
    // /writing's email button, which shares the hero's selection rule.
    const pages = /** @type {const} */ ([
      ['/', ['.hero-email', '.contact-email']],
      ['/writing', ['.page-ask-actions']],
    ]);
    for (const [path, places] of pages) {
      await page.goto(`${origin}${path}`, { waitUntil: 'networkidle' });
      await waitForReact(page);
      const before = path === '/' ? await resume.boundingBox() : null;
      for (const place of places) {
        const button = page.locator(`${place} button.js-only`);
        await button.click();
        const failed = await button
          .filter({ hasText: /^Failed/ })
          .waitFor({ timeout: 1000 })
          .then(() => true, () => false);
        expect(failed, `${place}: after a refused copy it says "${await button.textContent()}"`);
        const named = page.locator(place).getByRole('button', { name: 'Failed to copy email address', exact: true });
        expect((await named.count()) === 1, `${place}: no button named "Failed to copy email address"`);
        const address = (await page.locator(`${place} a`).first().textContent())?.trim() ?? '';
        const status = await page.locator(`${place} [role="status"]`).textContent();
        expect(
          Boolean(address) && (status ?? '').startsWith(`Copy failed. The email address is ${address},`),
          `${place}: the status says "${status}"`
        );
        // The selection must show on the address, even on the hero's button:
        // against the nearest background that's painted, not a clear one.
        const colors = await page.locator(`${place} a span`).first().evaluate((span) => {
          /** @type {Element | null} */
          let el = span;
          let own = 'rgba(0, 0, 0, 0)';
          while (el && own === 'rgba(0, 0, 0, 0)') {
            own = getComputedStyle(el).backgroundColor;
            el = el.parentElement;
          }
          return { selected: getComputedStyle(span, '::selection').backgroundColor, own };
        });
        expect(colors.selected !== colors.own, `${place}: the address's selection is ${colors.selected}, the same as its background`);
        await page.keyboard.press('ControlOrMeta+C');
        const pasted = await page.evaluate(() => navigator.clipboard.readText());
        expect(pasted.trim() === address, `${place}: Ctrl+C copied "${pasted}", not "${address}"`);
        // Plain text only, so the hero's button styles don't paste into an email.
        const types = await page.evaluate(async () =>
          (await navigator.clipboard.read()).flatMap((item) => [...item.types])
        );
        expect(!types.includes('text/html'), `${place}: Ctrl+C copied ${types.join(', ')}`);
        if (place === '.hero-email') {
          const after = await resume.boundingBox();
          expect(before?.y === after?.y, `Resume wrapped from y ${before?.y} to y ${after?.y}`);
        }
      }
    }
    await denied.close();
  });

  // The hero's actions: Copy sits 12px after the email button, on its row,
  // so it reads as part of it. Resume and the profiles start the next row,
  // 12px under the email and 24px apart. On one row at 1440, Copy read as
  // a fourth link.
  await test("the hero's email and Copy share a row, and the links start the next", async () => {
    for (const width of [1440, 390]) {
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await context.newPage();
      await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
      await waitForReact(page);
      const boxes = await page
        .locator('.hero-actions a, .hero-actions button.js-only')
        .evaluateAll((els) => els.map((el) => {
          const { left, right, top, bottom } = el.getBoundingClientRect();
          return { name: el.textContent?.trim() ?? '', left, right, top, bottom, middle: (top + bottom) / 2 };
        }));
      expect(boxes.length === 5, `${width}px: found ${boxes.length} actions in the hero, not 5`);
      const [email, copy, ...links] = boxes;
      const copyGap = copy.left - email.right;
      expect(Math.abs(copyGap - 12) < 0.5, `${width}px: ${copyGap}px between the email and Copy, not 12px`);
      expect(Math.abs(copy.middle - email.middle) < 1, `${width}px: Copy isn't on the email's row`);
      expect(Math.abs(links[0].left - email.left) < 0.5, `${width}px: "${links[0].name}" starts at ${links[0].left}, not under the email at ${email.left}`);
      const rowGap = links[0].top - email.bottom;
      expect(Math.abs(rowGap - 12) < 0.5, `${width}px: "${links[0].name}" is ${rowGap}px under the email, not 12px`);
      links.slice(1).forEach((box, i) => {
        const gap = box.left - links[i].right;
        expect(Math.abs(gap - 24) < 0.5, `${width}px: ${gap}px between "${links[i].name}" and "${box.name}", not 24px`);
        expect(Math.abs(box.middle - links[0].middle) < 1, `${width}px: "${box.name}" isn't on "${links[0].name}"'s row`);
      });
      await context.close();
    }
  });

  // A printed home page's first page is what a hiring committee reads.
  // Print drops backgrounds, so the email must be ink, and links are only
  // words on paper, so each prints on its own line with its address. 739
  // by 979 is Letter inside Chrome's default margins. Print is set before
  // loading, since switching media on a loaded page starts the button's
  // color transition.
  await test('a printed home page has the email in ink and every address on page 1', async () => {
    const context = await browser.newContext({ viewport: { width: 739, height: 979 }, colorScheme: 'dark' });
    const page = await context.newPage();
    await page.emulateMedia({ media: 'print', colorScheme: 'dark' });
    await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
    const printed = await page.evaluate(() => {
      const contact = document.querySelector('.contact');
      return {
        ink: getComputedStyle(document.body).color,
        contactBreak: contact ? getComputedStyle(contact).breakInside : 'no .contact',
        links: [...document.querySelectorAll('.hero-actions a')].map((a) => {
          const { left, top, bottom } = a.getBoundingClientRect();
          return {
            name: a.textContent?.trim() ?? '',
            href: a.getAttribute('href') ?? '',
            color: getComputedStyle(a).color,
            background: getComputedStyle(a).backgroundColor,
            after: getComputedStyle(a, '::after').content,
            left,
            top,
            bottom,
          };
        }),
      };
    });
    const [email, ...links] = printed.links;
    expect(email.color === printed.ink, `the email prints in ${email.color}, not the body's ${printed.ink}`);
    expect(email.background === 'rgba(0, 0, 0, 0)', `the email prints on ${email.background}`);
    expect(links.length === 3, `found ${links.length} links under the email, not 3`);
    links.forEach((link, i) => {
      const above = i === 0 ? email : links[i - 1];
      expect(link.top >= above.bottom - 0.5, `"${link.name}" shares a line with "${above.name}"`);
      const address = link.href.startsWith('/') ? `mevcaus.dev${link.href}` : link.href.replace(/^https:\/\/(www\.)?/, '');
      expect(link.after === `" ${address}"`, `"${link.name}" prints ${link.after} after it, not its address`);
      expect(Math.abs(link.left - email.left) < 0.5, `"${link.name}" starts at ${link.left}, not under the email at ${email.left}`);
      expect(link.bottom < 979, `"${link.name}" ends at ${link.bottom}px, past the first page`);
    });
    expect(printed.contactBreak === 'avoid', `Contact prints with break-inside: ${printed.contactBreak}`);
    await context.close();
  });

  // Paper has no header or footer, so a printed post names me under its
  // date (a line of its own, with no comma left hanging after the date)
  // and ends with its links, each followed by an address a reader can
  // type ("More about me" prints the bare domain).
  await test('a printed post names its author and ends with addresses', async () => {
    const context = await browser.newContext({ viewport: { width: 739, height: 979 } });
    const page = await context.newPage();
    await page.emulateMedia({ media: 'print' });
    for (const post of POST_INDEX) {
      await page.goto(`${origin}/writing/${post.slug}`, { waitUntil: 'networkidle' });
      const printed = await page.evaluate(() => {
        const byline = document.querySelector('.post-meta .phone-byline');
        const date = document.querySelector('.post-meta > time');
        return {
          byline: byline && byline.getClientRects().length > 0 ? /** @type {HTMLElement} */ (byline).innerText : null,
          below: Boolean(date && byline && byline.getBoundingClientRect().top >= date.getBoundingClientRect().bottom - 1),
          links: [...document.querySelectorAll('.way-back a')].map((a) => ({
            name: a.textContent?.trim() ?? '',
            shown: a.getClientRects().length > 0,
            after: getComputedStyle(a, '::after').content,
          })),
        };
      });
      expect(printed.byline?.trim() === `by ${NAME}`, `${post.slug} prints its byline as "${printed.byline}", not "by ${NAME}"`);
      expect(printed.below, `${post.slug} prints its byline beside the date, not under it`);
      expect(printed.links.length >= 2, `${post.slug} prints ${printed.links.length} closing links`);
      for (const link of printed.links) {
        expect(link.shown, `${post.slug}: "${link.name}" doesn't print`);
        expect(/^" \S+"$/.test(link.after), `${post.slug}: "${link.name}" prints ${link.after} after it, not an address`);
      }
      const home = printed.links.find((link) => link.name === 'More about me');
      expect(home?.after === '" mevcaus.dev"', `${post.slug}: "More about me" prints ${home?.after}, not the bare domain`);
    }
    await context.close();
  });

  // A rule in _redirects breaks with no error when its target goes away
  // (a renamed post or image), so each target must be in the build.
  await test('every redirect lands on a built file', async () => {
    expect(REDIRECTS.size > 0, 'build/_redirects has no rules');
    for (const [from, { to }] of REDIRECTS) {
      const { status } = await resolveFile(to);
      expect(status === 200, `${from} redirects to ${to}, which isn't in the build`);
    }
  });

  // URLs that are out in the world (shared links, the resume, old posts):
  // each answers with this status, and a redirect points at a page or file
  // that answers 200. A typo in a rule's source, a rename with no rule, or
  // a permanent move turned temporary fails here. Fetched, not opened in a
  // page, since a PDF would start a download.
  await test('old and published URLs still open', async () => {
    /** @type {[string, number, string?][]} */
    const urls = [
      ['/', 200],
      ['/writing', 200],
      ['/writing/two-sources-of-truth-zero-reconciliation', 200],
      ['/writing/shipping-a-feature-end-to-end', 200],
      ['/resume', 302, '/resume.pdf'],
      ['/writing/one-field-eight-stops', 301, '/writing/shipping-a-feature-end-to-end'],
      ['/writing/one-field-eight-stops/', 301, '/writing/shipping-a-feature-end-to-end'],
      ['/shop-watch-alert.png', 301, '/encore-alert.png'],
    ];
    for (const [from, status, to] of urls) {
      const res = await fetch(`${origin}${from}`, { redirect: 'manual' });
      expect(res.status === status, `${from} answered ${res.status}, not ${status}`);
      if (!to) continue;
      const location = res.headers.get('location');
      expect(location === to, `${from} redirects to ${location}, not ${to}`);
      const end = await fetch(`${origin}${to}`, { redirect: 'manual' });
      expect(end.status === 200, `${to} answered ${end.status}`);
    }
  });

  // A broken link preview fails quietly: LinkedIn and Slack just show no
  // card. Each page's og:image and twitter:image name one PNG in the build,
  // drawn at the 1200x630 its meta tags promise.
  await test('every page has a 1200x630 link preview', async () => {
    for (const path of paths) {
      const html = await (await fetch(origin + path)).text();
      /** @param {string} key */
      const meta = (key) => html.match(new RegExp(`<meta (?:property|name)="${key}" content="([^"]*)"`))?.[1];
      const image = meta('og:image');
      expect(!!image, `${path} has no og:image`);
      expect(meta('twitter:image') === image, `${path}'s twitter:image isn't its og:image`);
      const url = new URL(image ?? '');
      expect(/^[0-9a-f]{8}$/.test(url.searchParams.get('v') ?? ''), `${path}'s og:image has no ?v= hash`);
      const res = await fetch(origin + url.pathname);
      expect(res.status === 200, `${path}'s og:image ${url.pathname} answered ${res.status}`);
      // A PNG's width and height are the first two numbers in its header.
      const png = Buffer.from(await res.arrayBuffer());
      const size = `${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`;
      expect(size === '1200x630', `${url.pathname} is ${size}, not 1200x630`);
    }
  });

  // The header drops Resume on phones, so every page links the resume and
  // LinkedIn below the hero. The home page's footer leaves them to Contact,
  // also after a link or Back changes the page without a reload.
  await test('every page links the resume and LinkedIn once below the hero', async () => {
    const page = await context.newPage();
    const links = 'a[href="/resume.pdf"], a[href^="https://www.linkedin.com/"]';
    /** @param {string} path */
    const expectOnce = async (path) => {
      const hrefs = await page.locator('main, .site-footer').locator(links).evaluateAll((found) =>
        found.filter((a) => !a.closest('.hero')).map((a) => a.getAttribute('href')),
      );
      for (const href of ['/resume.pdf', 'https://www.linkedin.com/in/mevcaus']) {
        const count = hrefs.filter((h) => h === href).length;
        expect(count === 1, `${path} links ${href} ${count} times below the hero`);
      }
    };
    for (const path of paths) {
      await page.goto(`${origin}${path}`);
      await expectOnce(path);
    }
    const post = '/writing/shipping-a-feature-end-to-end';
    await page.goto(`${origin}/`);
    await waitForReact(page);
    await page.locator(`#writing a[href="${post}"]`).click();
    await page.waitForURL(`${origin}${post}`);
    await page.locator('main h1', { hasText: 'Shipping a Feature' }).waitFor();
    await expectOnce(`${post} (opened from /)`);
    await page.goBack();
    await page.locator('#contact').waitFor();
    await expectOnce('/ (after Back)');
    await page.close();
  });

  // The footer's link to this site's code shows "Source on GitHub" and is
  // named "Source on GitHub for this site" (Footer.tsx), since in a list of
  // links the short name could be my GitHub profile. Names come from the
  // accessibility tree, so a lost aria-label fails here.
  await test("the footer's source link says it's this site's code", async () => {
    const page = await context.newPage();
    for (const path of paths) {
      await page.goto(`${origin}${path}`);
      const footer = page.locator('.site-footer');
      const toSource = footer.locator(`a[href="${SOURCE_URL}"]`);
      expect((await toSource.count()) === 1, `${path}: the footer links the source ${await toSource.count()} times`);
      const named = footer.getByRole('link', { name: 'Source on GitHub for this site', exact: true });
      expect((await named.count()) === 1, `${path}: the footer's source link is named "${await toSource.first().getAttribute('aria-label') ?? (await toSource.first().textContent())}"`);
      // What's drawn is all its text: no hidden words for Find in page.
      const shown = ((await toSource.textContent()) ?? '').trim();
      expect(shown === 'Source on GitHub', `${path}: the footer's source link has the text "${shown}"`);
    }
    await page.close();
  });

  // The rail is scoped to sections that follow the hero, so a wrapper
  // around them would hide it without an error.
  await test('the page rail draws on the home page only', async () => {
    const page = await context.newPage();
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(origin, { waitUntil: 'networkidle' });
    const hero = await page.evaluate(() => {
      const inner = document.querySelector('.hero-inner');
      const name = document.querySelector('.hero-name');
      if (!inner || !name) return { found: false };
      return {
        found: true,
        line: getComputedStyle(inner, '::after').content !== 'none',
        stop: getComputedStyle(name, '::before').content !== 'none',
      };
    });
    expect(hero.found, 'no .hero-inner or .hero-name on the home page');
    expect(Boolean(hero.line && hero.stop), `home rail's first piece: ${JSON.stringify(hero)}`);
    const home = await railParts(page);
    expect(home.length > 1, 'fewer than two sections on the home page');
    // The last stop ends the line, so its section draws no piece.
    const drawn = home.map((part, i) => part.stop && part.line === (i < home.length - 1));
    expect(drawn.every(Boolean), `home rail: ${JSON.stringify(home)}`);
    await page.goto(`${origin}/writing`, { waitUntil: 'networkidle' });
    const writing = await railParts(page);
    expect(writing.every((part) => !part.line && !part.stop), `/writing rail: ${JSON.stringify(writing)}`);
    await page.close();
  });

  // Every stop hangs out of its heading's box, so a focus ring hugs the
  // word. Above phones the line runs through each stop's center: outside
  // the text from 1120px, through the stops hanging in the gutter on
  // tablets, sliding between the two with no jump (rail.css). It starts
  // on the first stop (the name's), ends on the last, and every stop stays
  // inside the window. Pseudo-elements have no box to measure, so each is
  // placed from its computed style. The hero draws its piece from its
  // inner box, which holds the text edge as a section does. The phone
  // breakpoint is 40em, so it moves with the reader's text size (960px at
  // 24px text) while 1120px doesn't: both sizes are checked, and at the
  // breakpoint itself no line is drawn.
  await test('every stop sits out of its heading, and above phones the rail meets each at its center, at 16 and 24px text', async () => {
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await cdp.send('Page.enable');
    await page.goto(origin, { waitUntil: 'networkidle' });
    for (const fontSize of [16, 24]) {
      // Chrome's default sizes are 16 and 13; 24 and 20 is a larger default.
      await cdp.send('Page.setFontSizes', { fontSizes: { standard: fontSize, fixed: fontSize === 16 ? 13 : 20 } });
      const phoneMax = 40 * fontSize;
      await page.setViewportSize({ width: phoneMax, height: 900 });
      const onPhone = await page.locator('main .hero-inner, main .hero ~ .section').evaluateAll((parts) =>
        parts.filter((part) => getComputedStyle(part, '::after').content !== 'none').length,
      );
      expect(onPhone === 0, `${phoneMax}px at ${fontSize}px text: ${onPhone} rail piece(s) drawn on a phone`);
      // Phones draw no line, but each stop still sits out of its heading's
      // box (on the text edge, the word 16px after it), so a focus ring
      // after a header link hugs the word there too.
      for (const width of [280, 320, 390, phoneMax]) {
        await page.setViewportSize({ width, height: 900 });
        const stops = await page.locator('main .hero ~ .section').evaluateAll((sections) =>
          sections.map((section) => {
            const box = section.getBoundingClientRect();
            const heading = /** @type {HTMLElement} */ (section.querySelector('.section-title'));
            const head = heading.getBoundingClientRect();
            const stop = getComputedStyle(heading, '::before');
            const size = parseFloat(stop.height);
            return {
              absolute: stop.position === 'absolute',
              textEdge: box.left + parseFloat(getComputedStyle(section).paddingLeft),
              stopLeft: head.left + parseFloat(stop.left),
              gap: -parseFloat(stop.left) - parseFloat(stop.width),
              // Its center against the heading's, as flex centering gave before.
              offCenter: parseFloat(stop.top) + parseFloat(stop.marginTop) + size / 2 - head.height / 2,
            };
          })
        );
        const at = `${width}px at ${fontSize}px text`;
        expect(stops.length > 2, `${at}: fewer than three sections after the hero`);
        for (const [i, stop] of stops.entries()) {
          expect(stop.absolute, `${at}, section ${i}: the stop is inside its heading's box`);
          expect(Math.abs(stop.stopLeft - stop.textEdge) < 1, `${at}, section ${i}: stop at ${stop.stopLeft}, text edge at ${stop.textEdge}`);
          expect(Math.abs(stop.gap - 16) < 1, `${at}, section ${i}: ${stop.gap}px from the stop to the word`);
          expect(Math.abs(stop.offCenter) < 1, `${at}, section ${i}: the stop is ${stop.offCenter}px off the heading's center`);
        }
      }
      const widths = fontSize === 16 ? [641, 768, 1024, 1119, 1120, 1180, 1440] : [phoneMax + 1, 1024, 1119, 1120, 1440];
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 });
        const at = `${width}px at ${fontSize}px text`;
        const rail = await page.locator('main .hero-inner, main .hero ~ .section').evaluateAll((parts) =>
          parts.map((section) => {
            const box = section.getBoundingClientRect();
            const line = getComputedStyle(section, '::after');
            const heading = /** @type {HTMLElement} */ (section.querySelector('.hero-name, .section-title'));
            const head = heading.getBoundingClientRect();
            const stop = getComputedStyle(heading, '::before');
            const size = parseFloat(stop.width);
            return {
              // Out of the heading's box, so a focus ring hugs the word.
              absolute: stop.position === 'absolute',
              headLeft: head.left,
              textEdge: box.left + parseFloat(getComputedStyle(section).paddingLeft),
              hasLine: line.content !== 'none',
              lineX: box.left + parseFloat(line.left) + parseFloat(line.width) / 2,
              lineTop: box.top + parseFloat(line.top),
              lineBottom: box.top + parseFloat(line.top) + parseFloat(line.height),
              stopX: head.left + parseFloat(stop.left) + size / 2,
              stopY: head.top + head.height / 2,
              size,
            };
          })
        );
        expect(rail.length > 2, `${at}: no rail sections`);
        expect(rail[0].hasLine, `${at}: the hero draws no piece from the name`);
        const last = rail.length - 1;
        expect(!rail[last].hasLine, `${at}: the last section draws a piece past its stop`);
        for (const [i, part] of rail.entries()) {
          // The last stop has no piece of its own, so it sits on the one before.
          const lineX = i < last ? part.lineX : rail[i - 1].lineX;
          expect(Math.abs(lineX - part.stopX) < 1, `${at}, section ${i}: line at ${lineX}, stop at ${part.stopX}`);
          expect(part.stopX - part.size / 2 >= 12, `${at}, section ${i}: stop ${part.stopX - part.size / 2}px from the window's edge`);
          expect(part.absolute, `${at}, section ${i}: the stop is inside its heading's box`);
          expect(Math.abs(part.headLeft - part.textEdge) < 1, `${at}, section ${i}: heading at ${part.headLeft}, text edge at ${part.textEdge}`);
        }
        // Each piece runs from its section's stop to the next section's, so
        // the pieces meet under a stop (11px across). Pieces that met on bare
        // line left a lighter tick at zoom levels like 125%.
        for (let i = 0; i < last; i++) {
          const [part, next] = [rail[i], rail[i + 1]];
          expect(part.hasLine, `${at}: section ${i} draws no piece`);
          expect(Math.abs(part.lineTop - part.stopY) < 1.5, `${at}: section ${i}'s piece starts at ${part.lineTop}, its stop at ${part.stopY}`);
          expect(Math.abs(part.lineBottom - next.stopY) < 1.5, `${at}: section ${i}'s piece ends at ${part.lineBottom}, the next stop at ${next.stopY}`);
        }
      }
      // Dragging the window across 1120px moves the line smoothly: the text
      // edge moves half of each step, and the offset takes up to all of
      // that, so the line moves at most half a step. It once jumped 26px.
      let before = { width: 0, x: 0 };
      for (let width = 1040; width <= 1160; width += 4) {
        await page.setViewportSize({ width, height: 900 });
        const [x, workStop] = await page.locator('main .hero-inner').evaluate((inner) => {
          const line = getComputedStyle(inner, '::after');
          const heading = /** @type {HTMLElement} */ (document.querySelector('#work .section-title'));
          const stop = getComputedStyle(heading, '::before');
          return [
            inner.getBoundingClientRect().left + parseFloat(line.left) + parseFloat(line.width) / 2,
            heading.getBoundingClientRect().left + parseFloat(stop.left) + parseFloat(stop.width) / 2,
          ];
        });
        expect(Math.abs(x - workStop) < 1, `${width}px at ${fontSize}px text: line at ${x}, Work's stop at ${workStop}`);
        if (before.width) {
          const moved = Math.abs(x - before.x);
          expect(moved <= (width - before.width) / 2 + 0.5, `${before.width} to ${width}px at ${fontSize}px text: the line moved ${moved}px`);
        }
        before = { width, x };
      }
    }
    await page.close();
  });

  // The hero's last row of links and a section's closing link have 44px
  // boxes that hang below their text into the next section, which is
  // positioned for the rail from 641px up and would paint over them.
  await test('link rows that hang into the next section take a tap at their bottom edge', async () => {
    const page = await context.newPage();
    for (const width of [768, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(origin, { waitUntil: 'networkidle' });
      const links = await page.locator('.hero-actions a.text-link, .section-more a').evaluateAll((all) =>
        all.map((a) => {
          a.scrollIntoView({ block: 'center', behavior: 'instant' });
          const box = a.getBoundingClientRect();
          const x = box.left + box.width / 2;
          const missed = [box.top + 1, box.bottom - 1].filter((y) => document.elementFromPoint(x, y)?.closest('a') !== a);
          return { label: a.textContent, height: box.height, missed: missed.map((y) => Math.round(y - box.top)) };
        })
      );
      expect(links.length >= 5, `${width}px: found ${links.length} links`);
      for (const link of links) {
        expect(link.height >= 43.5, `${width}px: "${link.label}" is ${link.height}px tall`);
        expect(link.missed.length === 0, `${width}px: "${link.label}" misses a tap ${link.missed.join(' and ')}px below its top`);
      }
    }
    await page.close();
  });

  // Links in a line of small type are only about 20px tall, so .meta-link
  // (controls.css) grows their tap area to 44px, centered or toward a gap
  // (OpenToNote.css grows a post's phone byline email down). Each area
  // must be 44px tall, and a tap just inside its top and bottom edges must
  // land on the link. /writing has none since its email became a button.
  await test('small links on the home page and a post have 44px tap areas', async () => {
    const page = await context.newPage();
    await page.setViewportSize({ width: 390, height: 844 });
    for (const [path, least] of /** @type {const} */ ([['/', 3], ['/writing/shipping-a-feature-end-to-end', 1]])) {
      await page.goto(`${origin}${path}`, { waitUntil: 'networkidle' });
      const links = page.locator('main a.meta-link');
      const count = await links.count();
      expect(count >= least, `${path}: found ${count} small links`);
      for (let i = 0; i < count; i++) {
        const link = links.nth(i);
        // Centered, so both test points are on screen (elementFromPoint gives
        // null off screen).
        const area = await link.evaluate((a) => {
          a.scrollIntoView({ block: 'center', behavior: 'instant' });
          const box = a.getBoundingClientRect();
          const after = getComputedStyle(a, '::after');
          const top = box.top + parseFloat(after.top);
          const bottom = box.bottom - parseFloat(after.bottom);
          const x = box.left + box.width / 2;
          const missed = [top + 1, bottom - 1]
            .filter((y) => document.elementFromPoint(x, y)?.closest('a') !== a)
            .map((y) => Math.round(y - box.top));
          return { height: bottom - top, missed };
        });
        const label = await link.textContent();
        // NaN (an inset that isn't a length) fails here instead of passing.
        expect(area.height >= 43.5, `${path}: "${label}"'s tap area is ${area.height}px tall`);
        expect(
          area.missed.length === 0,
          `${path}: "${label}" misses a tap ${area.missed.join(' and ')}px below its top`
        );
      }
    }
    await page.close();
  });

  // /writing's one email is in its byline (WritingList). It must end on an
  // iPhone's first screen under Safari's toolbars (390x664).
  await test("/writing's email is on a phone's first screen", async () => {
    const page = await context.newPage();
    await page.setViewportSize({ width: 390, height: 664 });
    await page.goto(`${origin}/writing`);
    const bottom = await page.evaluate(() => {
      const email = document.querySelector('.page-byline a[href^="mailto:"]');
      return email && email.getClientRects().length ? email.getBoundingClientRect().bottom : null;
    });
    expect(bottom !== null && bottom <= 664, `the byline's email ends at ${bottom}`);
    await page.close();
  });

  // On touch screens a post's whole row opens it (log.css), so a tap on
  // its date or description lands on its title link. With a mouse only the
  // title does, so the description can still be selected. The title stays
  // the row's only link.
  await test('on touch screens a tap anywhere on a post row opens the post', async () => {
    for (const hasTouch of [true, false]) {
      const phone = await browser.newContext({ hasTouch, isMobile: hasTouch, viewport: { width: 412, height: 780 } });
      const page = await phone.newPage();
      for (const path of ['/', '/writing']) {
        await page.goto(`${origin}${path}`, { waitUntil: 'networkidle' });
        const rows = await page.evaluate(() =>
          [...document.querySelectorAll('.post-row')].map((row) => {
            const link = row.querySelector('.log-title-link');
            const parts = [...row.querySelectorAll('.log-meta, .log-dek')];
            return {
              title: link?.textContent ?? '',
              focusable: row.querySelectorAll('a[href], button, input, select, textarea, [tabindex]').length,
              opens: parts.map((part) => {
                part.scrollIntoView({ block: 'center' });
                const box = part.getBoundingClientRect();
                return document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)?.closest('a') === link;
              }),
            };
          }),
        );
        expect(rows.length > 0, `${path} has no post rows`);
        for (const row of rows) {
          // Anything else clickable needs its own place above the row's link.
          expect(row.focusable === 1, `${path}: "${row.title}" has ${row.focusable} focusable elements, not 1`);
          const wrong = row.opens.some((opens) => opens !== hasTouch);
          expect(!wrong, `${path}, ${hasTouch ? 'touch' : 'mouse'}: "${row.title}" opens from its date or description: ${row.opens}`);
        }
      }
      await phone.close();
    }
  });

  // A post's "Read next" description opens the next post on touch screens
  // (WritingPost.css), as a /writing row does, and never with a mouse. The
  // links around it keep their own taps.
  await test('on touch screens a tap on a post\'s "Read next" description opens the next post', async () => {
    for (const hasTouch of [true, false]) {
      const phone = await browser.newContext({ hasTouch, isMobile: hasTouch, viewport: { width: 412, height: 780 } });
      const page = await phone.newPage();
      for (const path of paths.filter((p) => p.startsWith('/writing/'))) {
        await page.goto(`${origin}${path}`, { waitUntil: 'networkidle' });
        const result = await page.evaluate(() => {
          const dek = document.querySelector('.post-next-dek');
          const link = document.querySelector('.post-next a');
          if (!dek || !link) return null;
          dek.scrollIntoView({ block: 'center' });
          const box = dek.getBoundingClientRect();
          const opens = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)?.closest('a') === link;
          // Each other link's center and its top and bottom edges, 1px in.
          const covered = [...document.querySelectorAll('.way-back a')]
            .filter((other) => other !== link)
            .filter((other) => {
              const r = other.getBoundingClientRect();
              const x = r.left + r.width / 2;
              return [r.top + 1, r.top + r.height / 2, r.bottom - 1].some(
                (y) => document.elementFromPoint(x, y)?.closest('a') !== other,
              );
            })
            .map((other) => other.textContent);
          return { opens, covered };
        });
        expect(result !== null, `${path} has no "Read next" description`);
        if (result === null) continue;
        expect(result.opens === hasTouch, `${path}, ${hasTouch ? 'touch' : 'mouse'}: the description opens the post: ${result.opens}`);
        expect(result.covered.length === 0, `${path}, ${hasTouch ? 'touch' : 'mouse'}: covered: ${result.covered.join(', ')}`);
      }
      await phone.close();
    }
  });

  // The hero's "Go" link is one short word in a sentence, so Hero.css
  // grows its tap area sideways to 44px. A tap 21px left or right of its
  // middle must land on it, and one 13px above or below (a line's height
  // away) must not, so it never covers the lines around it.
  await test("the hero's one-word link is 44px wide to a tap", async () => {
    const page = await context.newPage();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(origin, { waitUntil: 'networkidle' });
    const links = page.locator('.hero-word-link');
    expect((await links.count()) === 1, `found ${await links.count()} one-word links in the hero`);
    const result = await links.first().evaluate((a) => {
      const box = a.getBoundingClientRect();
      const x = box.left + box.width / 2;
      const y = box.top + box.height / 2;
      /** @param {number} dx @param {number} dy */
      const hits = (dx, dy) => document.elementFromPoint(x + dx, y + dy)?.closest('a') === a;
      return {
        width: box.width,
        missed: [-21, 21].filter((dx) => !hits(dx, 0)),
        over: [-13, 13].filter((dy) => hits(0, dy)),
      };
    });
    expect(result.width < 44, `the link is ${result.width}px wide, so the test proves nothing`);
    expect(result.missed.length === 0, `a tap ${result.missed.join(' and ')}px from its middle misses it`);
    expect(result.over.length === 0, `a tap ${result.over.join(' and ')}px above or below lands on it`);
    await page.close();
  });

  // Find in page searches hidden text too, so a search for "Java" used to
  // stop on the hero link's invisible " (JavaDropbox)". Where a link goes
  // is in its aria-label now: no hidden text, and a name that starts with
  // the words drawn.
  await test("the hero's links and project notes name their place without hidden text", async () => {
    const page = await context.newPage();
    await page.goto(origin, { waitUntil: 'networkidle' });
    const links = await page.locator('.hero-proof a').evaluateAll((as) =>
      as.map((a) => {
        const href = a.getAttribute('href') ?? '';
        const target = href.startsWith('#') ? document.getElementById(href.slice(1))?.querySelector('h3') : null;
        return {
          drawn: /** @type {HTMLElement} */ (a).innerText.replace(/\u00a0/g, ' '),
          all: (a.textContent ?? '').replace(/\u00a0/g, ' '),
          where: target ? (target.textContent ?? '').trim() : 'write-up',
        };
      }),
    );
    expect(links.length === 3, `found ${links.length} links in the hero's proof`);
    for (const { drawn, all, where } of links) {
      expect(all === drawn, `"${drawn}" has text that isn't drawn: "${all}"`);
      const named = page.getByRole('link', { name: `${drawn} (${where})`, exact: true });
      expect((await named.count()) === 1, `no link named "${drawn} (${where})"`);
    }
    // The same for the note headings that carry their project's name.
    const notes = await page.locator('#projects .log-note h4[aria-label]').evaluateAll((h4s) =>
      h4s.map((h4) => ({
        drawn: /** @type {HTMLElement} */ (h4).innerText.replace(/\u00a0/g, ' '),
        all: (h4.textContent ?? '').replace(/\u00a0/g, ' '),
        where: (h4.closest('article')?.querySelector('h3')?.textContent ?? '').trim(),
      })),
    );
    expect(notes.length >= 4, `only ${notes.length} note headings carry a project's name`);
    for (const { drawn, all, where } of notes) {
      expect(all === drawn, `"${drawn}" has text that isn't drawn: "${all}"`);
      const named = page.getByRole('heading', { name: `${drawn} (${where})`, exact: true });
      expect((await named.count()) === 1, `no heading named "${drawn} (${where})"`);
    }
    const full = page.getByRole('link', { name: "Full size image of encore's sample alert", exact: true });
    expect((await full.count()) === 1 && (await full.textContent())?.trim() === 'Full size', 'the figure link lost its name or shows more than "Full size"');
    await page.close();
  });

  // The same on every page, as an allowlist: hidden text is left only where
  // nothing drawn can carry a name. That's a live region (role="status",
  // empty until it speaks), the theme toggle's name (an icon-only button),
  // a post row's "About " before its project (it sits in a paragraph,
  // which can't take an aria-label), and the date column's comma. Anything else names itself with
  // aria-label, so Find in page for "email" or "update" stops only on words
  // a reader can see.
  await test('hidden text is only a status, the theme toggle, a post row\'s "About", or the date comma', async () => {
    const page = await context.newPage();
    for (const path of paths) {
      await page.goto(`${origin}${path}`, { waitUntil: 'networkidle' });
      await waitForReact(page);
      // The toggle's name is on every page, so none found means the class
      // was renamed and this check would pass on nothing.
      const all = await page.locator('.visually-hidden').count();
      expect(all > 0, `${path}: no .visually-hidden elements at all`);
      // Hidden by its own rules rather than the class (a section's CSS can
      // copy them), so check what's drawn: any text in a box clipped to
      // nothing must be a .visually-hidden the allowlist below reads, or the
      // date column's comma (log.css), kept for the pause it gives a screen
      // reader. 375x548 too, where Hero.css once clipped the hero's "Now".
      const viewport = page.viewportSize();
      for (const [width, height] of [[1440, 900], [390, 844], [375, 548]]) {
        await page.setViewportSize({ width, height });
        const unlisted = await page.evaluate(() =>
          [...document.body.querySelectorAll('*')]
            .filter((el) => {
              if (!el.textContent?.trim() || el.closest('.visually-hidden, .log-meta-comma')) return false;
              const style = getComputedStyle(el);
              // Not drawn at all, so Find can't stop on it either.
              if (style.display === 'none') return false;
              const box = el.getBoundingClientRect();
              const clipped =
                style.clip === 'rect(0px, 0px, 0px, 0px)' || ['inset(50%)', 'inset(100%)'].includes(style.clipPath);
              const tiny = ['hidden', 'clip'].includes(style.overflow) && box.width <= 1 && box.height <= 1;
              return clipped || tiny;
            })
            .map((el) => el.textContent?.trim() ?? ''),
        );
        expect(unlisted.length === 0, `${path} at ${width}x${height}: hidden text outside .visually-hidden "${unlisted.join('", "')}"`);
      }
      if (viewport) await page.setViewportSize(viewport);
      const stray = await page.locator('.visually-hidden').evaluateAll((spans) =>
        spans
          .filter(
            (span) =>
              span.getAttribute('role') !== 'status' &&
              !span.closest('.theme-toggle') &&
              !(span.closest('.log-meta') && span.textContent === 'About '),
          )
          .map((span) => span.textContent ?? ''),
      );
      expect(stray.length === 0, `${path}: hidden text "${stray.join('", "')}"`);
      // Every Copy still says what it copies, with only "Copy" drawn.
      const drawn = await page.locator('button.text-action').filter({ hasText: /^Copy$/ }).count();
      const named = await page.getByRole('button', { name: 'Copy email address', exact: true }).count();
      expect(drawn === named, `${path}: ${drawn} Copy buttons, ${named} named "Copy email address"`);
    }
    await page.close();
  });

  // The Copy after the address where a post ends sits inside a sentence,
  // so HiringAsk.css grows its tap area past the line instead.
  await test("the post ending's Copy has a 44px tap area and copies the address", async () => {
    const clip = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
    const page = await clip.newPage();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${origin}/writing/shipping-a-feature-end-to-end`, { waitUntil: 'networkidle' });
    await waitForReact(page);
    const copy = page.locator('.hiring-ask button');
    expect((await copy.count()) === 1, 'the post ending has no Copy button');
    const { missed, height, line } = await copy.evaluate((button) => {
      button.scrollIntoView({ block: 'center', behavior: 'instant' });
      const box = button.getBoundingClientRect();
      const x = box.left + box.width / 2;
      const y = box.top + box.height / 2;
      return {
        missed: [-20, 20].filter((dy) => document.elementFromPoint(x, y + dy)?.closest('button') !== button),
        height: box.height,
        // 0 with no paragraph around it, so the height check fails.
        line: button.parentElement ? parseFloat(getComputedStyle(button.parentElement).lineHeight) : 0,
      };
    });
    expect(height < line, `Copy is ${height}px tall, so it pushes its ${line}px line apart`);
    expect(missed.length === 0, `Copy misses a tap ${missed.join(' and ')}px from its middle`);
    await copy.click();
    const copied = await copy
      .filter({ hasText: /^Copied$/ })
      .waitFor({ timeout: 1000 })
      .then(() => true, () => false);
    expect(copied, `a click says "${await copy.textContent()}"`);
    const pasted = await page.evaluate(() => navigator.clipboard.readText());
    expect(pasted === 'mev@mevcaus.dev', `Copy put "${pasted}" on the clipboard`);
    await clip.close();
  });

  await test('text typed before hydration is what the form sends', async () => {
    const page = await context.newPage();
    const errors = watchErrors(page);

    // Hold the app's JS back until the fields are filled in.
    let heldBack = false;
    /** @type {() => void} */
    let release = () => {};
    const held = new Promise((done) => (release = () => done(undefined)));
    await page.route(
      (url) => url.pathname === entry,
      async (route) => {
        heldBack = true;
        await held;
        await route.continue();
      }
    );

    /** @type {Record<string, string> | null} */
    let sent = null;
    /** @type {() => void} */
    let answer = () => {};
    const answered = new Promise((done) => (answer = () => done(undefined)));
    await page.route(FORMSPREE, async (route) => {
      sent = route.request().postDataJSON();
      await answered;
      await route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
    });

    const typed = { name: 'Smoke Test', email: 'smoke@example.com', message: 'Typed early.' };
    await page.goto(origin, { waitUntil: 'commit' });
    // The form starts closed. Opening it is native, so it works before
    // the JS runs, and hydration must leave it open.
    await page.locator('#contact summary').click();
    const form = page.getByRole('form', { name: 'Contact form' });
    await form.getByLabel('Your name').fill(typed.name);
    await form.getByLabel('Your email').fill(typed.email);
    await form.getByLabel('Message').fill(typed.message);
    expect(heldBack, `${entry} was never requested, so typing may have raced hydration`);

    release();
    await waitForReact(page);
    await page.waitForLoadState('networkidle');
    const kept = await form.getByLabel('Message').inputValue();
    expect(kept === typed.message, `the message field reads "${kept}" after hydration`);
    const send = form.getByRole('button', { name: 'Send message' });
    const idleWidth = (await send.boundingBox())?.width;
    await send.click();
    // While Formspree hasn't answered, the button says so and keeps its
    // width (both labels share one grid cell, Contact.css).
    const busy = form.getByRole('button', { name: 'Sending…' });
    await busy.waitFor({ timeout: 2000 });
    const busyWidth = (await busy.boundingBox())?.width;
    expect(idleWidth !== undefined && busyWidth === idleWidth, `Send is ${idleWidth}px wide, then ${busyWidth}px while sending`);
    // Said wherever focus is, from a status outside the busy form.
    const said = await page.locator('#contact p[role="status"]').textContent();
    expect(said === 'Sending your message.', `while sending, the form's status says "${said}"`);
    answer();
    await page.getByRole('status').filter({ hasText: 'Sent' }).waitFor({ timeout: 5000 });

    // The empty honeypot (_gotcha) goes out too; Formspree only drops it filled.
    const expected = { ...typed, _gotcha: '' };
    expect(JSON.stringify(sent) === JSON.stringify(expected), `sent ${JSON.stringify(sent)}`);
    expectNoErrors(errors);
    await page.close();
  });

  await context.close();
} finally {
  await browser.close();
  server.close();
}

if (failures.length > 0) {
  console.log(`\n${failures.length} failed`);
  process.exit(1);
}
console.log('\nall passed');
