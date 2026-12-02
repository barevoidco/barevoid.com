/**
 * The barevoid mark: a lowercase b whose bowl holds the void, a round
 * counter, with one dot at its centre. The dot is the only colour in the
 * brand. All of the geometry is in the constants below, in SVG user units.
 */

/** Width of the stem. */
export const STEM = 26;

/** Height of the whole mark. */
export const HEIGHT = 100;

/** Radius of the bowl's round end. */
export const BOWL = 32;

/** The counter, the void inside the bowl. */
export const COUNTER = { cx: STEM + BOWL / 2 - 2, cy: HEIGHT - BOWL, r: 14 } as const;

/** The dot inside the counter. */
export const DOT = { cx: COUNTER.cx, cy: COUNTER.cy, r: COUNTER.r / 2 } as const;

/** Width of the whole mark: the bowl's straight part plus its round end. */
export const WIDTH = COUNTER.cx + BOWL;

/** The b's body with the counter cut out, for an SVG path with fill-rule evenodd. */
export const BODY = [
  `M0 0H${STEM}V${HEIGHT - 2 * BOWL}H${COUNTER.cx}`,
  `A${BOWL} ${BOWL} 0 0 1 ${COUNTER.cx} ${HEIGHT}H0Z`,
  `M${COUNTER.cx + COUNTER.r} ${COUNTER.cy}`,
  `A${COUNTER.r} ${COUNTER.r} 0 1 0 ${COUNTER.cx - COUNTER.r} ${COUNTER.cy}`,
  `A${COUNTER.r} ${COUNTER.r} 0 1 0 ${COUNTER.cx + COUNTER.r} ${COUNTER.cy}Z`,
].join(' ');

/** The colours of the mark on one kind of background. */
export interface MarkColours {
  readonly ink: string;
  readonly dot: string;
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
    `<style>.b{fill:${light.ink}}.d{fill:${light.dot}}` +
    `@media (prefers-color-scheme:dark){.b{fill:${dark.ink}}.d{fill:${dark.dot}}}</style>` +
    `<path class="b" fill-rule="evenodd" d="${BODY}"/>` +
    `<circle class="d" cx="${DOT.cx}" cy="${DOT.cy}" r="${DOT.r}"/>` +
    `</svg>`
  );
}
