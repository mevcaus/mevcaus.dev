import { StrictMode } from 'react';
import type { ReactElement } from 'react';
import { StaticRouter } from './router';
import { AppRoutes } from './App';
import { POST_INDEX } from './data/postIndex';
import { NOT_FOUND_PATH } from './routes';
import { SITE_TITLE, pageTitle } from './data/site';
import { CARD_DEGREE, CARD_LEAD, EMAIL } from './data/contact';

// Used only at build time (scripts/prerender.mjs), which renders each page
// below into its own HTML file, so it shows before any JS runs.

export function app(url: string): ReactElement {
  return (
    <StrictMode>
      <StaticRouter pathname={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>
  );
}

export interface Page {
  url: string;
  // Under build/. Cloudflare Pages serves writing.html at /writing.
  file: string;
  title: string;
  // Left out, the page keeps the site's description from index.html.
  description?: string;
  // og:type. Left out, it's "website".
  type?: 'article';
  // The lazy route's source file, so its CSS can load with the page.
  lazy?: string;
  // Kept out of search, with no canonical link or og:url: it's served at
  // whatever path wasn't found, not at an address of its own.
  noindex?: boolean;
  // The link preview, a 1200x630 PNG under public/ (scripts/og_image.py),
  // and alt text that says what it says. Left out, it's the home card.
  image?: { path: string; alt: string };
}

export const PAGES: readonly Page[] = [
  { url: '/', file: 'index.html', title: SITE_TITLE },
  {
    url: '/writing',
    file: 'writing.html',
    title: pageTitle('Writing'),
    description:
      "Write-ups on things I've built and the calls I made along the way, from Truckstop and my own projects.",
    lazy: 'src/sections/WritingList.tsx',
  },
  ...POST_INDEX.map((post) => ({
    url: `/writing/${post.slug}`,
    file: `writing/${post.slug}.html`,
    title: pageTitle(post.title),
    description: 'preview' in post ? post.preview : post.description,
    type: 'article' as const,
    lazy: 'src/sections/WritingPost.tsx',
    image: {
      path: `/og/${post.slug}.png`,
      alt: `${post.title}, by Mev Causevic, mevcaus.dev. ${CARD_LEAD} ${CARD_DEGREE}. ${EMAIL}.`.replace(/\u00a0/g, ' '),
    },
  })),
  // Cloudflare Pages serves it, with status 404, at any path no file matches.
  { url: NOT_FOUND_PATH, file: '404.html', title: pageTitle('Not found'), noindex: true },
];
