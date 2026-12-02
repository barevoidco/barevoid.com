import { describe, expect, it } from 'vitest';
import { EXTENT, GRID_SIZE, frame, origin } from './grid';

describe('frame', () => {
  it('holds each edge cell of the grid once and no inner cell', () => {
    const cells = frame();
    const keys = cells.map((c) => `${c.row},${c.col}`);
    expect(new Set(keys).size).toBe(cells.length);
    expect(cells).toHaveLength(4 * (GRID_SIZE - 1));
    const last = GRID_SIZE - 1;
    for (const { row, col } of cells) {
      expect(row === 0 || row === last || col === 0 || col === last).toBe(true);
    }
  });

  it('runs clockwise from the top-left corner', () => {
    const cells = frame(3);
    expect(cells).toEqual([
      { row: 0, col: 0 },
      { row: 0, col: 1 },
      { row: 0, col: 2 },
      { row: 1, col: 2 },
      { row: 2, col: 2 },
      { row: 2, col: 1 },
      { row: 2, col: 0 },
      { row: 1, col: 0 },
    ]);
  });

  it.each([0, 1, 2.5, -3])('rejects size %s', (size) => {
    expect(() => frame(size)).toThrow(RangeError);
  });
});

describe('origin', () => {
  it('puts the last cell flush with the grid edge', () => {
    const { x, y } = origin({ row: GRID_SIZE - 1, col: GRID_SIZE - 1 });
    expect(x + 7).toBe(EXTENT);
    expect(y + 7).toBe(EXTENT);
  });
});
