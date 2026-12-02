import { describe, expect, it } from 'vitest';
import { BODY, BOWL, COUNTER, DOT, HEIGHT, STEM, WIDTH, standalone } from './mark';

describe('mark geometry', () => {
  it('centres the dot in the counter', () => {
    expect(DOT.cx).toBe(COUNTER.cx);
    expect(DOT.cy).toBe(COUNTER.cy);
    expect(DOT.r).toBeLessThan(COUNTER.r);
  });

  it('centres the counter on the bowl', () => {
    expect(COUNTER.cy).toBe(HEIGHT - BOWL);
    expect(COUNTER.cx + BOWL).toBe(WIDTH);
  });

  it('leaves the stem whole beside the counter', () => {
    expect(COUNTER.cx - COUNTER.r).toBeGreaterThanOrEqual(STEM);
  });

  it('keeps the bowl wall as thick on every side', () => {
    const wall = BOWL - COUNTER.r;
    expect(WIDTH - (COUNTER.cx + COUNTER.r)).toBe(wall);
    expect(HEIGHT - (COUNTER.cy + COUNTER.r)).toBe(wall);
    expect(COUNTER.cy - COUNTER.r - (HEIGHT - 2 * BOWL)).toBe(wall);
  });

  it('draws only numbers inside the view box', () => {
    const numbers = BODY.match(/-?\d+(\.\d+)?/g)?.map(Number) ?? [];
    expect(numbers.length).toBeGreaterThan(0);
    for (const n of numbers) {
      expect(n).toBeGreaterThanOrEqual(0);
      expect(n).toBeLessThanOrEqual(Math.max(WIDTH, HEIGHT));
    }
  });
});

describe('standalone', () => {
  it('uses the light colours by default and the dark ones in dark mode', () => {
    const svg = standalone('barevoid', { ink: '#111', dot: '#f00' }, { ink: '#eee', dot: '#f55' });
    expect(svg).toContain('.b{fill:#111}.d{fill:#f00}');
    expect(svg).toContain('@media (prefers-color-scheme:dark){.b{fill:#eee}.d{fill:#f55}}');
    expect(svg).toContain('<title>barevoid</title>');
  });
});
