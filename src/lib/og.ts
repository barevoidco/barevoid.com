import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import { BODY, DOT, HEIGHT, WIDTH } from './mark';

/** Size of a social preview image, the one Open Graph and X both expect. */
export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

/** What a preview image says: a small line above, and the title in one or more lines. */
export interface OgCard {
  readonly kicker: string;
  readonly lines: readonly string[];
}

const ground = '#0b0b0c';
const text = '#f3f3f0';
const muted = '#a3a39d';
const signal = '#ff5a33';

interface Node {
  type: string;
  props: Record<string, unknown> & { children?: Node | string | (Node | string)[] };
}

type Children = NonNullable<Node['props']['children']>;

function el(type: string, style: Record<string, string | number>, children?: Children, extra: Record<string, unknown> = {}): Node {
  return { type, props: children === undefined ? { style, ...extra } : { style, children, ...extra } };
}

const require = createRequire(import.meta.url);
const fontFile = (weight: 400 | 600) =>
  require.resolve(`@fontsource/hanken-grotesk/files/hanken-grotesk-latin-${weight}-normal.woff`);

let fonts: Promise<{ name: string; data: Buffer; weight: 400 | 600; style: 'normal' }[]> | undefined;

function loadFonts() {
  fonts ??= Promise.all(
    ([400, 600] as const).map(async (weight) => ({
      name: 'Hanken Grotesk',
      data: await readFile(fontFile(weight)),
      weight,
      style: 'normal' as const,
    })),
  );
  return fonts;
}

function markUri(): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}">` +
    `<path fill="${text}" fill-rule="evenodd" d="${BODY}"/>` +
    `<circle cx="${DOT.cx}" cy="${DOT.cy}" r="${DOT.r}" fill="${signal}"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

// The hero's dot field: a grid of dots that fades out towards the left, where
// the title is. Drawn as one SVG so its fade comes from an SVG mask.
function fieldUri(): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${OG_WIDTH}" height="${OG_HEIGHT}">` +
    `<defs><pattern id="p" width="28" height="28" patternUnits="userSpaceOnUse">` +
    `<circle cx="14" cy="14" r="1.6" fill="${text}" fill-opacity="0.24"/></pattern>` +
    `<radialGradient id="g" cx="0.88" cy="0.12" r="0.75"><stop offset="0" stop-color="#fff"/>` +
    `<stop offset="0.55" stop-color="#fff" stop-opacity="0.45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>` +
    `<mask id="m"><rect width="100%" height="100%" fill="url(#g)"/></mask></defs>` +
    `<rect width="100%" height="100%" fill="url(#p)" mask="url(#m)"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

/**
 * Returns the title size for the longest line, so a long post title steps
 * down rather than running off the image.
 */
export function titleSize(lines: readonly string[]): number {
  const longest = Math.max(...lines.map((l) => l.length));
  if (longest <= 18) return 104;
  if (longest <= 26) return 84;
  return 64;
}

function card({ kicker, lines }: OgCard): Node {
  const markHeight = 56;
  const size = titleSize(lines);
  return el(
    'div',
    {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      width: OG_WIDTH,
      height: OG_HEIGHT,
      padding: 72,
      boxSizing: 'border-box',
      backgroundColor: ground,
      color: text,
      fontFamily: 'Hanken Grotesk',
    },
    [
      el('img', { position: 'absolute', top: 0, left: 0 }, undefined, { src: fieldUri(), width: OG_WIDTH, height: OG_HEIGHT }),
      el('div', { display: 'flex', alignItems: 'center', gap: 16 }, [
        el('img', {}, undefined, { src: markUri(), width: (markHeight * WIDTH) / HEIGHT, height: markHeight }),
        el('div', { fontSize: 46, fontWeight: 600, letterSpacing: -1.6 }, 'barevoid'),
      ]),
      el('div', { display: 'flex', flexDirection: 'column', gap: 24 }, [
        el('div', { fontSize: 30, color: muted }, kicker),
        el(
          'div',
          { display: 'flex', flexDirection: 'column', fontSize: size, fontWeight: 600, lineHeight: 0.95, letterSpacing: -size / 26 },
          lines.map((line, i) =>
            el('div', { display: 'flex', alignItems: 'flex-end' }, [
              line,
              // The full stop is the mark's dot, as in the site's headline.
              ...(i === lines.length - 1
                ? [el('div', { width: size / 5, height: size / 5, marginLeft: size / 13, marginBottom: size / 7.5, borderRadius: size / 10, backgroundColor: signal })]
                : []),
            ]),
          ),
        ),
      ]),
    ],
  );
}

/** Renders a social preview image as a PNG, in the site's type and colours. */
export async function renderOg(content: OgCard): Promise<Uint8Array<ArrayBuffer>> {
  if (content.lines.length === 0) throw new Error('a preview image needs at least one line of title');
  const svg = await satori(card(content) as Parameters<typeof satori>[0], {
    width: OG_WIDTH,
    height: OG_HEIGHT,
    fonts: await loadFonts(),
  });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: OG_WIDTH } }).render().asPng();
  // Copy into a plain ArrayBuffer-backed array, which is what a Response body accepts.
  return new Uint8Array(png);
}
