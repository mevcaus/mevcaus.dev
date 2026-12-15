// Highlights a code file into the HTML that a post's code block stores in
// src/data/posts.ts, with light and dark colors in one pass.
//
// Usage: node scripts/highlight.mjs FILE LANGUAGE > out.html
// Example: node scripts/highlight.mjs Snippet.java java
import { readFile } from 'node:fs/promises';
import { codeToHtml } from 'shiki';

const [file, lang] = process.argv.slice(2);
if (!file || !lang) {
  console.error('usage: node scripts/highlight.mjs FILE LANGUAGE');
  process.exit(1);
}

const code = (await readFile(file, 'utf8')).replace(/\n$/, '');
const html = await codeToHtml(code, {
  lang,
  themes: { light: 'light-plus', dark: 'dark-plus' },
});
process.stdout.write(html);
