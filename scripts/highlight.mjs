// Highlights a post's code snippet (src/data/snippets) into HTML with light
// and dark colors in one pass. vite.config.ts calls it at build time for
// every `?highlight` import.
import { codeToHtml } from 'shiki';

/**
 * Each token's colors go in CSS variables (--shiki-light, --shiki-dark), not
 * an inline color, so WritingPost.css picks one per theme. Two light-plus
 * colors miss AA on --bg-code (3.98:1 and 4.46:1), so they're swapped for
 * darker versions of the same hues (5.3:1 and 5.4:1). A `//` comment line
 * gets the class line-comment and its leading spaces as --indent, so on a
 * phone it can wrap like prose and hang under its own text (WritingPost.css).
 * @param {string} code @param {string} lang @returns {Promise<string>}
 */
export const highlight = (code, lang) => {
  const lines = code.split('\n');
  return codeToHtml(code, {
    lang,
    themes: { light: 'light-plus', dark: 'dark-plus' },
    defaultColor: false,
    colorReplacements: {
      'light-plus': { '#267f99': '#1f6a80', '#008000': '#076f49' },
    },
    transformers: [
      {
        line(node, line) {
          const text = lines[line - 1];
          const rest = text.trimStart();
          if (!rest.startsWith('//')) return;
          this.addClassToHast(node, 'line-comment');
          node.properties.style = `--indent:${text.length - rest.length}ch`;
        },
      },
    ],
  });
};
