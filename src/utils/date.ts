export function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

const MONTHS = ['Jan.', 'Feb.', 'Mar.', 'Apr.', 'May', 'June', 'July', 'Aug.', 'Sep.', 'Oct.', 'Nov.', 'Dec.'];

/** "2026-11" to "Nov. 2026", the way the resume writes months. */
export function formatMonth(month: string): string {
  const [year, m] = month.split('-').map(Number);
  const name = MONTHS[m - 1];
  if (!name || !year) throw new Error(`Not a YYYY-MM month: ${month}`);
  return `${name} ${year}`;
}
