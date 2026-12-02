import { describe, expect, it } from 'vitest';
import { ON_DARK, ON_LIGHT, logoSvg, markSvg, toPng } from './brand';

const dimensions = (svg: string) => {
  const m = /viewBox="([\d.\s-]+)"/.exec(svg);
  if (!m?.[1]) throw new Error('no viewBox');
  const [, , w, h] = m[1].trim().split(/\s+/).map(Number);
  return { w: w ?? 0, h: h ?? 0 };
};

describe('markSvg', () => {
  it('draws the mark in the colours given', () => {
    const svg = markSvg(ON_LIGHT);
    expect(svg).toContain(`fill="${ON_LIGHT.ink}"`);
    expect(svg).toContain(`fill="${ON_LIGHT.dot}"`);
  });
});

describe('logoSvg', () => {
  it('crops to a wide logo with outlined letters and no font reference', async () => {
    const svg = await logoSvg(ON_DARK);
    const { w, h } = dimensions(svg);
    expect(w / h).toBeGreaterThan(3);
    expect(svg).not.toMatch(/<text|font-family/);
    expect(svg).toContain('<title>barevoid</title>');
  });
});

describe('toPng', () => {
  it('renders at the width asked, keeping proportions', () => {
    const png = toPng(markSvg(ON_DARK), 360);
    const view = new DataView(png.buffer);
    expect(view.getUint32(16)).toBe(360);
    expect(view.getUint32(20)).toBe(500);
  });
});
