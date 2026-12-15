import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { highlight } from './scripts/highlight.mjs';

/**
 * `import html from './snippets/x.java?highlight'` gives the file's
 * highlighted HTML as a string. Shiki runs here at build time, so the posts
 * keep plain code files and the browser never downloads a highlighter. The
 * file extension is the language. The dev server adds its own `import` flag
 * to the query, so look for `highlight` among the params.
 */
function highlightCode(): Plugin {
  return {
    name: 'highlight-code',
    enforce: 'pre',
    async load(id) {
      const [file, query = ''] = id.split('?', 2);
      if (!new URLSearchParams(query).has('highlight')) return null;
      this.addWatchFile(file);
      const code = (await readFile(file, 'utf8')).replace(/\n$/, '');
      const html = await highlight(code, extname(file).slice(1));
      return `export default ${JSON.stringify(html)};`;
    },
  };
}

// Cloudflare Pages runs `npm run build` and serves build/, so keep that folder.
export default defineConfig({
  plugins: [highlightCode(), react()],
  build: {
    outDir: 'build',
    // scripts/prerender.mjs reads it to link each lazy page's CSS, then deletes it.
    manifest: true,
  },
});
