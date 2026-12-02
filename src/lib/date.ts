const longDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/**
 * Formats a date the way the site shows it, such as "2 December 2026". Dates
 * from front matter are midnight UTC, so the day is read in UTC; a local time
 * zone west of Greenwich would otherwise show the day before.
 */
export function formatDate(date: Date): string {
  return longDate.format(date);
}

/** Returns the date as YYYY-MM-DD, for a <time datetime> attribute. */
export function isoDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}
