import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import { hankenGrotesk } from './fonts';
import { BODY, HEIGHT, WIDTH, type MarkColours } from './mark';

/** The mark's colours on a dark background. */
export const ON_DARK: MarkColours = { ink: '#ff5a33' };

/** The mark's colours on a light background. */
export const ON_LIGHT: MarkColours = { ink: '#ff4a1f' };

/** Returns the mark alone as an SVG document in fixed colours. */
export function markSvg(colours: MarkColours): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH * 4}" height="${HEIGHT * 4}">` +
    `<title>barevoid</title>` +
    `<path fill="${colours.ink}" fill-rule="evenodd" d="${BODY}"/></svg>`
  );
}

/**
 * Returns the logo, the mark beside the wordmark, as an SVG document. The
 * wordmark's letters are outlines, so the file needs no font to display, and
 * the document is cropped to the logo's own bounds.
 */
export async function logoSvg(colours: MarkColours): Promise<string> {
  const markHeight = 100;
  const mark = `data:image/svg+xml;base64,${Buffer.from(markSvg(colours)).toString('base64')}`;
  const drawn = await satori(
    {
      type: 'div',
      props: {
        style: { display: 'flex', alignItems: 'center', gap: 22, fontFamily: 'Hanken Grotesk', color: colours.ink === ON_LIGHT.ink ? '#0b0b0c' : '#f3f3f0' },
        children: [
          { type: 'img', props: { src: mark, width: (markHeight * WIDTH) / HEIGHT, height: markHeight, style: {} } },
          // Sized so the x-height sits with the mark, as in the site header.
          { type: 'div', props: { style: { fontSize: 88, fontWeight: 700, letterSpacing: -5, lineHeight: 1 }, children: 'barevoid' } },
        ],
      },
    } as Parameters<typeof satori>[0],
    { width: 800, height: 140, fonts: await hankenGrotesk() },
  );
  const box = new Resvg(drawn).getBBox();
  if (!box) throw new Error('the logo drew nothing');
  const view = [box.x, box.y, box.width, box.height].map((n) => Math.round(n * 100) / 100);
  return drawn.replace(
    /^<svg[^>]*>/,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view.join(' ')}" width="${view[2]}" height="${view[3]}"><title>barevoid</title>`,
  );
}

/** Renders an SVG document to a PNG of the given width, keeping its proportions. */
export function toPng(svg: string, width: number): Uint8Array<ArrayBuffer> {
  return new Uint8Array(new Resvg(svg, { fitTo: { mode: 'width', value: width } }).render().asPng());
}
