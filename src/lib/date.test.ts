import { describe, expect, it } from 'vitest';
import { formatDate, isoDay } from './date';

describe('formatDate', () => {
  it.each([
    ['2026-12-02', '2 December 2026'],
    ['2027-01-31', '31 January 2027'],
  ])('shows %s as %s', (day, want) => {
    expect(formatDate(new Date(day))).toBe(want);
  });

  it('keeps the front-matter day whatever the local time zone', () => {
    // Front matter dates parse as midnight UTC; one minute earlier is the previous day.
    expect(formatDate(new Date('2026-12-02T00:00:00Z'))).toBe('2 December 2026');
    expect(formatDate(new Date('2026-12-01T23:59:00Z'))).toBe('1 December 2026');
  });
});

describe('isoDay', () => {
  it('returns the UTC day', () => {
    expect(isoDay(new Date('2026-12-02'))).toBe('2026-12-02');
  });
});
