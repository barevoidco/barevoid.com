/**
 * The square grid of cells zelk's mark is drawn on, so the site can draw
 * that mark from its cells rather than ship a copy of the file.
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
