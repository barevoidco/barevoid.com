import { describe, expect, it } from 'vitest';
import { DOT, END, INNER, ON_DARK, ON_LIGHT, OUTER, RING, START, WIDTH, standalone } from './mark';

describe('Breach geometry', () => {
  it('centres the dot in the 60-degree opening', () => {
    expect(360 - (END - START)).toBe(60);
    expect(Math.atan2(DOT.cy, DOT.cx) * 180 / Math.PI).toBeCloseTo((START + END - 360) / 2);
  });

  it('keeps the ring and dot inside the view box', () => {
    expect(OUTER).toBeLessThan(WIDTH / 2);
    expect(Math.max(Math.abs(DOT.cx), Math.abs(DOT.cy)) + DOT.r).toBe(OUTER);
    expect(OUTER - INNER).toBeGreaterThan(0);
  });

  it('leaves space between the dot and both tips at favicon size', () => {
    for (const angle of [START, END]) {
      const radians = angle * Math.PI / 180;
      const distance = Math.abs(DOT.cx * Math.sin(radians) - DOT.cy * Math.cos(radians));
      expect((distance - DOT.r) * 16 / WIDTH).toBeGreaterThan(2);
    }
  });
});

describe('standalone', () => {
  it('renders the same mark in both colour schemes', () => {
    const svg = standalone('barevoid', ON_LIGHT, ON_DARK);
    expect(svg).toContain(RING);
    expect(svg).toContain('prefers-color-scheme:dark');
    for (const colours of [ON_LIGHT, ON_DARK]) {
      expect(svg).toContain(colours.ink);
      expect(svg).toContain(colours.dot);
    }
    expect(svg).toContain('<title>barevoid</title>');
  });
});
