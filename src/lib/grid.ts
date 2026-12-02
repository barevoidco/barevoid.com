/**
 * Every barevoid mark is drawn on the same square grid of cells. Product
 * marks fill some of its cells; the barevoid mark is the grid's frame with
 * nothing inside it.
 */

/** Cells per side of the grid. */
export const GRID_SIZE = 5;

/** Side of one cell, in SVG user units. */
export const CELL = 7;

/** Space between neighbouring cells, in SVG user units. */
export const GAP = 1;

/** Side of the whole grid, in SVG user units. */
export const EXTENT = GRID_SIZE * CELL + (GRID_SIZE - 1) * GAP;

export interface Cell {
  readonly row: number;
  readonly col: number;
}

/** Returns the SVG position of a cell's top-left corner. */
export function origin(cell: Cell): { x: number; y: number } {
  return { x: cell.col * (CELL + GAP), y: cell.row * (CELL + GAP) };
}

/**
 * Returns the cells around the edge of a size×size grid, clockwise from the
 * top-left corner, each cell once.
 */
export function frame(size: number = GRID_SIZE): Cell[] {
  if (!Number.isInteger(size) || size < 2) {
    throw new RangeError(`frame needs an integer size of at least 2, got ${size}`);
  }
  const last = size - 1;
  const cells: Cell[] = [];
  for (let col = 0; col <= last; col++) cells.push({ row: 0, col });
  for (let row = 1; row <= last; row++) cells.push({ row, col: last });
  for (let col = last - 1; col >= 0; col--) cells.push({ row: last, col });
  for (let row = last - 1; row >= 1; row--) cells.push({ row, col: 0 });
  return cells;
}
