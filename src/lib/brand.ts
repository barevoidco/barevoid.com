import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import { hankenGrotesk } from './fonts';
import { BODY, DOT, HEIGHT, WIDTH, type MarkColours } from './mark';

/** The mark's colours on a dark background, as the site uses them. */
export const ON_DARK: MarkColours = { ink: '#f3f3f0', dot: '#ff5a33' };

/** The mark's colours on a light background; the dot is a shade deeper to hold its contrast. */
export const ON_LIGHT: MarkColours = { ink: '#0b0b0c', dot: '#ff4a1f' };

/** Returns the mark alone as an SVG document in fixed colours. */
export function markSvg(colours: MarkColours): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH * 4}" height="${HEIGHT * 4}">` +
    `<title>barevoid</title>` +
    `<path fill="${colours.ink}" fill-rule="evenodd" d="${BODY}"/>` +
    `<circle cx="${DOT.cx}" cy="${DOT.cy}" r="${DOT.r}" fill="${colours.dot}"/></svg>`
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
        style: { display: 'flex', alignItems: 'center', gap: 26, fontFamily: 'Hanken Grotesk', color: colours.ink },
        children: [
          { type: 'img', props: { src: mark, width: (markHeight * WIDTH) / HEIGHT, height: markHeight, style: {} } },
          // Sized so the x-height sits with the bowl, as in the site header.
          { type: 'div', props: { style: { fontSize: 112, fontWeight: 600, letterSpacing: -4, lineHeight: 1 }, children: 'barevoid' } },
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
