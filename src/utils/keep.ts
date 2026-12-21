/**
 * Holds a phrase on one line: its spaces become no-break spaces, so a line
 * can break before or after it but never inside ("about 6 weeks", "Fall
 * 2024"). The source keeps the phrase as it reads, so it can be searched.
 */
export const keep = (phrase: string): string => phrase.replace(/ /g, '\u00a0');

/**
 * Joins a stack list into one line of text that breaks only between items,
 * never inside one ("REST API", "JUnit 5", "Linux (systemd)").
 */
export const stackList = (items: readonly string[]): string =>
  items.map((item) => keep(item)).join(', ');

/** Marks a held run for `InlineText` (components/InlineText.tsx). */
export const HELD = /\u2062([^\u2062\u2063]*)\u2063/g;

/**
 * Holds a phrase on one line like `keep`, but lets it wrap again with very
 * large text on a phone, where it would be wider than the line and break
 * inside a word. `InlineText` renders it as a `.held` span.
 */
export const hold = (phrase: string): string => `\u2062${phrase}\u2063`;
