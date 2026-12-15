/**
 * Shiki makes each code block's <pre> a tab stop (tabindex="0") so keyboard
 * users can scroll it sideways, but leaves the stop without a name. This
 * names it after the block's caption. A plain <pre> can't carry a name, so
 * it also becomes a group ("FileServingService.java, group").
 *
 * The HTML comes from scripts/highlight.mjs at build time. If Shiki ever
 * stops starting it with <pre, this throws and the prerender fails, rather
 * than shipping unnamed tab stops again.
 */
export function labelCodeBlock(html: string, captionId: string): string {
  if (!html.startsWith('<pre ')) {
    throw new Error(`highlighted code should start with <pre, got ${html.slice(0, 20)}`);
  }
  return html.replace('<pre ', `<pre role="group" aria-labelledby="${captionId}" `);
}
