import { ON_DARK, ON_LIGHT, logoSvg, markSvg, toPng } from './brand';
import type { MarkColours } from './mark';

/** A downloadable brand file, as the brand page lists it. */
export interface Asset {
  /** The file name, also its path under /brand/. */
  readonly file: string;
  readonly kind: 'logo' | 'mark';
  readonly background: 'dark' | 'light';
  readonly format: 'svg' | 'png';
}

const kinds = ['logo', 'mark'] as const;
const backgrounds = ['dark', 'light'] as const;
const formats = ['svg', 'png'] as const;

/** Every brand file, logo before mark, dark before light, SVG before PNG. */
export const assets: readonly Asset[] = kinds.flatMap((kind) =>
  backgrounds.flatMap((background) =>
    formats.map((format) => ({ file: `barevoid-${kind}-on-${background}.${format}`, kind, background, format })),
  ),
);

/** PNG widths: wide enough for slides and print without being heavy. */
const pngWidth = { logo: 2000, mark: 512 } as const;

/** Returns a brand file's bytes and its media type. */
export async function render(asset: Asset): Promise<{ body: string | Uint8Array<ArrayBuffer>; type: string }> {
  const colours: MarkColours = asset.background === 'dark' ? ON_DARK : ON_LIGHT;
  const svg = asset.kind === 'logo' ? await logoSvg(colours) : markSvg(colours);
  if (asset.format === 'svg') return { body: svg, type: 'image/svg+xml' };
  return { body: toPng(svg, pngWidth[asset.kind]), type: 'image/png' };
}
