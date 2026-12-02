import { CELL, origin, type Cell } from './grid';

/** Returns the SVG rectangles for the given cells, one per cell. */
export function rects(cells: readonly Cell[]): string {
  return cells
    .map((cell) => {
      const { x, y } = origin(cell);
      return `<rect x="${x}" y="${y}" width="${CELL}" height="${CELL}"/>`;
    })
    .join('');
}
