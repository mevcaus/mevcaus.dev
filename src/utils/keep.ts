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
