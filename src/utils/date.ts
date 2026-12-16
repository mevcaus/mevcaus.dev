// Dates are written the way the resume writes them ("Nov. 2026"), from a
// fixed table rather than the runtime's locale, so the prerendered HTML and
// the browser always agree. A malformed date throws, which fails the
// prerender at build time instead of shipping a bad <time dateTime>.
const MONTHS = ['Jan.', 'Feb.', 'Mar.', 'Apr.', 'May', 'June', 'July', 'Aug.', 'Sep.', 'Oct.', 'Nov.', 'Dec.'];
const LONG_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const DAY = /^(\d{4})-(\d{2})-(\d{2})$/;
const MONTH = /^(\d{4})-(\d{2})$/;

/** "2026-12-14" to "Dec. 14, 2026". */
export function formatDate(date: string): string {
  const [year, m, day] = (DAY.exec(date) ?? []).slice(1).map(Number);
  const name = MONTHS[m - 1];
  // Day 0 of the next month is the last day of this one.
  const lastDay = new Date(Date.UTC(year, m, 0)).getUTCDate();
  if (!name || day < 1 || day > lastDay) throw new Error(`Not a YYYY-MM-DD date: ${date}`);
  return `${name} ${day}, ${year}`;
}

/** "2026-11" to "Nov. 2026", or "November 2026" with `long`. */
export function formatMonth(month: string, { long = false } = {}): string {
  const [year, m] = (MONTH.exec(month) ?? []).slice(1).map(Number);
  const name = (long ? LONG_MONTHS : MONTHS)[m - 1];
  if (!name) throw new Error(`Not a YYYY-MM month: ${month}`);
  return `${name} ${year}`;
}
