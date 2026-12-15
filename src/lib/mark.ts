/** A lowercase b on a sixteen-unit grid, with a detached pixel above the bowl. */
export const WIDTH = 100;
export const HEIGHT = 100;
export const BOWL = [
  'M0 0H25V25H75L100 50V75L75 100H0Z',
  'M25 50H75V75H25Z',
].join(' ');
export const PIXEL = 'M81.25 0H100V18.75H81.25Z';
export const BODY = BOWL + ' ' + PIXEL;

/** The colours of the mark on one kind of background. */
export interface MarkColours {
  readonly ink: string;
}

/**
 * Returns the mark as a standalone SVG document that switches colours with
 * the viewer's colour scheme, for places page CSS can't reach, such as a
 * favicon.
 */
export function standalone(title: string, light: MarkColours, dark: MarkColours): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}">` +
    `<title>${title}</title>` +
    `<style>.b{fill:${light.ink}}` +
    `@media (prefers-color-scheme:dark){.b{fill:${dark.ink}}}</style>` +
    `<path class="b" fill-rule="evenodd" d="${BODY}"/>` +
    `</svg>`
  );
}
