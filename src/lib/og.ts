import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import { hankenGrotesk } from './fonts';
import { BODY, COUNTER, DOT, HEIGHT, WIDTH } from './mark';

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

function markUri(): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}">` +
    `<path fill="${text}" fill-rule="evenodd" d="${BODY}"/>` +
    `<circle cx="${DOT.cx}" cy="${DOT.cy}" r="${DOT.r}" fill="${signal}"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

// The hero's void: two hairline circles, inner to outer as the mark's dot is
// to its counter, running off the right edge as on the site.
function voidUri(): string {
  const outer = 300;
  const inner = (outer * DOT.r) / COUNTER.r;
  const cx = OG_WIDTH - 140;
  const cy = OG_HEIGHT / 2;
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${OG_WIDTH}" height="${OG_HEIGHT}" fill="none">` +
    `<circle cx="${cx}" cy="${cy}" r="${outer}" stroke="${text}" stroke-opacity="0.12" stroke-width="1.5"/>` +
    `<circle cx="${cx}" cy="${cy}" r="${inner}" stroke="${text}" stroke-opacity="0.08" stroke-width="1.5"/></svg>`;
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
      el('img', { position: 'absolute', top: 0, left: 0 }, undefined, { src: voidUri(), width: OG_WIDTH, height: OG_HEIGHT }),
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
    fonts: await hankenGrotesk(),
  });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: OG_WIDTH } }).render().asPng();
  // Copy into a plain ArrayBuffer-backed array, which is what a Response body accepts.
  return new Uint8Array(png);
}
