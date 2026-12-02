import { CELL, EXTENT, origin, type Cell } from './grid';

/** Returns the SVG rectangles for the given cells, one per cell. */
export function rects(cells: readonly Cell[]): string {
  return cells
    .map((cell) => {
      const { x, y } = origin(cell);
      return `<rect x="${x}" y="${y}" width="${CELL}" height="${CELL}"/>`;
    })
    .join('');
}

/**
 * Returns a standalone SVG document of the cells, filled with light on light
 * backgrounds and dark on dark ones, for use where CSS from the page can't
 * reach, such as a favicon.
 */
export function standalone(cells: readonly Cell[], title: string, light: string, dark: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${EXTENT} ${EXTENT}">` +
    `<title>${title}</title>` +
    `<style>g{fill:${light}}@media (prefers-color-scheme:dark){g{fill:${dark}}}</style>` +
    `<g>${rects(cells)}</g></svg>`
  );
}
