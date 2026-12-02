import { describe, expect, it } from 'vitest';
import { OG_HEIGHT, OG_WIDTH, renderOg, titleSize } from './og';

const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

// A PNG's IHDR chunk starts at byte 16 with the width and height as big-endian u32s.
function size(png: Uint8Array): { width: number; height: number } {
  const view = new DataView(png.buffer, png.byteOffset, png.byteLength);
  return { width: view.getUint32(16), height: view.getUint32(20) };
}

describe('renderOg', () => {
  it('renders a PNG at the Open Graph size', async () => {
    const png = await renderOg({ kicker: 'Writing', lines: ['Start with nothing'] });
    expect([...png.slice(0, 8)]).toEqual(PNG_SIGNATURE);
    expect(size(png)).toEqual({ width: OG_WIDTH, height: OG_HEIGHT });
  });

  it('refuses a card without a title', async () => {
    await expect(renderOg({ kicker: 'Writing', lines: [] })).rejects.toThrow(/at least one line/);
  });
});

describe('titleSize', () => {
  it('steps the title down as the longest line grows', () => {
    const short = titleSize(['Start with nothing']);
    const medium = titleSize(['Why zelk owns the loop']);
    const long = titleSize(['A much longer title that would never fit at full size']);
    expect(short).toBeGreaterThan(medium);
    expect(medium).toBeGreaterThan(long);
  });

  it('sizes by the longest line, not the first', () => {
    expect(titleSize(['The rest', 'is void, and a much longer line'])).toBe(titleSize(['is void, and a much longer line']));
  });
});
