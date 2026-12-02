import { describe, expect, it } from 'vitest';
import { CELL, EXTENT, GRID_SIZE, origin } from './grid';

describe('origin', () => {
  it('puts the first cell at the corner', () => {
    expect(origin({ row: 0, col: 0 })).toEqual({ x: 0, y: 0 });
  });

  it('puts the last cell flush with the grid edge', () => {
    const { x, y } = origin({ row: GRID_SIZE - 1, col: GRID_SIZE - 1 });
    expect(x + CELL).toBe(EXTENT);
    expect(y + CELL).toBe(EXTENT);
  });
});
