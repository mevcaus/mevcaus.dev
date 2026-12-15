/**
 * Joins a stack list into one line of text that breaks only between items,
 * never inside one ("REST API", "JUnit 5", "Linux (systemd)").
 */
export const stackList = (items: readonly string[]): string =>
  items.map((item) => item.replace(/ /g, '\u00a0')).join(', ');
