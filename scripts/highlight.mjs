// Highlights a code file into the HTML that a post's code block stores in
// src/data/posts.ts, with light and dark colors in one pass.
//
// Usage: node scripts/highlight.mjs FILE LANGUAGE > out.html
// Example: node scripts/highlight.mjs Snippet.java java
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { codeToHtml } from 'shiki';

/**
 * Each token's colors go in CSS variables (--shiki-light, --shiki-dark), not
 * an inline color, so WritingPost.css picks one per theme. Two light-plus
 * colors miss AA on --bg-code (3.98:1 and 4.46:1), so they're swapped for
 * darker versions of the same hues (5.3:1 and 5.4:1).
 * @param {string} code @param {string} lang @returns {Promise<string>}
 */
export const highlight = (code, lang) =>
  codeToHtml(code, {
    lang,
    themes: { light: 'light-plus', dark: 'dark-plus' },
    defaultColor: false,
    colorReplacements: {
      'light-plus': { '#267f99': '#1f6a80', '#008000': '#076f49' },
    },
  });

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [file, lang] = process.argv.slice(2);
  if (!file || !lang) {
    console.error('usage: node scripts/highlight.mjs FILE LANGUAGE');
    process.exit(1);
  }
  const code = (await readFile(file, 'utf8')).replace(/\n$/, '');
  process.stdout.write(await highlight(code, lang));
}
