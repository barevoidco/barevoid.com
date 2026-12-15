import { describe, expect, it } from 'vitest';
import { BODY, HEIGHT, WIDTH, standalone } from './mark';

describe('mark geometry', () => {
  it('draws a body, counter and detached pixel', () => {
    expect(WIDTH).toBe(HEIGHT);
    expect(BODY.match(/Z/g)).toHaveLength(3);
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
    const svg = standalone('barevoid', { ink: '#111' }, { ink: '#eee' });
    expect(svg).toContain('.b{fill:#111}');
    expect(svg).toContain('@media (prefers-color-scheme:dark){.b{fill:#eee}}');
    expect(svg).toContain('<title>barevoid</title>');
  });
});
