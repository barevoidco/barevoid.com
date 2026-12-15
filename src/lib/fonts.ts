import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

/** A font as Satori takes it. */
export interface SatoriFont {
  name: string;
  data: Buffer;
  weight: 400 | 600 | 700;
  style: 'normal';
}

const require = createRequire(import.meta.url);
let loaded: Promise<SatoriFont[]> | undefined;

/**
 * Returns Hanken Grotesk in the weights the generated images use, read once
 * from the installed Fontsource package. Satori reads WOFF but not WOFF2.
 */
export function hankenGrotesk(): Promise<SatoriFont[]> {
  loaded ??= Promise.all(
    ([400, 600, 700] as const).map(async (weight) => ({
      name: 'Hanken Grotesk',
      data: await readFile(require.resolve(`@fontsource/hanken-grotesk/files/hanken-grotesk-latin-${weight}-normal.woff`)),
      weight,
      style: 'normal' as const,
    })),
  );
  return loaded;
}
