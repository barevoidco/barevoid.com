/** Breach is centred on the origin, with a 60° opening towards the dot. */
export const WIDTH = 54;
export const HEIGHT = WIDTH;
export const VIEWBOX = '-27 -27 54 54';
export const DOT = { cx: 20.5, cy: -20.5, r: 5 } as const;
export const START = -15;
export const END = 285;
export const OUTER = 25.5;
export const INNER = 18.5;

export function point(radius: number, degrees: number): string {
  const angle = degrees * Math.PI / 180;
  return [Math.cos(angle), Math.sin(angle)].map(n => (radius * n).toFixed(4)).join(' ');
}

export function arc(radius: number): string {
  return `M${point(radius, START)}A${radius} ${radius} 0 1 1 ${point(radius, END)}`;
}

export const RING = arc(OUTER) + `L${point(INNER, END)}A${INNER} ${INNER} 0 1 0 ${point(INNER, START)}Z`;

export interface MarkColours {
  readonly ink: string;
  readonly dot: string;
}

export const ON_DARK: MarkColours = { ink: '#f3f3f0', dot: '#ff5a33' };
export const ON_LIGHT: MarkColours = { ink: '#0b0b0c', dot: '#ff4a1f' };

export function standalone(title: string, light: MarkColours, dark: MarkColours): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEWBOX}">` +
    `<title>${title}</title>` +
    `<style>path{fill:${light.ink}}circle{fill:${light.dot}}` +
    `@media (prefers-color-scheme:dark){path{fill:${dark.ink}}circle{fill:${dark.dot}}}</style>` +
    `<path d="${RING}"/><circle cx="${DOT.cx}" cy="${DOT.cy}" r="${DOT.r}"/></svg>`
  );
}
