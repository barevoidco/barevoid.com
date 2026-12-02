import type { Cell } from '../lib/grid';

/** The colours a product mark is drawn in. */
export interface MarkColours {
  readonly cells: string;
  readonly head: string;
}

/** One row of a product's spec table. */
export interface Spec {
  readonly label: string;
  readonly value: string;
}

/** Something barevoid makes, as the site lists it. */
export interface Product {
  readonly name: string;
  readonly summary: string;
  readonly status: string;
  /** The Go module path hosts import, without a package suffix. */
  readonly module: string;
  readonly specs: readonly Spec[];
  /** Where to read more; absent until the product has a public home. */
  readonly href?: string;
  /** The cells of the 5x5 grid the product's mark fills, in drawing order. */
  readonly mark: readonly Cell[];
  /** The mark's last cell, drawn in the head colour. */
  readonly head: Cell;
  readonly colours: MarkColours;
}

const row = (r: number, from: number, to: number): Cell[] =>
  Array.from({ length: to - from + 1 }, (_, i) => ({ row: r, col: from + i }));

// The module path follows the barevoid.com import path planned for zelk's
// move to the barevoidco organisation; the code still lives elsewhere today.
const zelkModule = 'barevoid.com/zelk';

export const products: readonly Product[] = [
  {
    name: 'zelk',
    summary:
      'An agent loop for Go, and a coding agent built on it. Runs in your terminal, your CI or your editor.',
    status: 'pre-release',
    module: zelkModule,
    specs: [
      { label: 'module', value: zelkModule },
      { label: 'surfaces', value: 'go library, cli, tui, acp' },
      { label: 'platforms', value: 'linux, macos, windows' },
      { label: 'license', value: 'MIT' },
    ],
    mark: [
      ...row(0, 0, 4),
      { row: 1, col: 3 },
      { row: 2, col: 2 },
      { row: 3, col: 1 },
      ...row(4, 0, 3),
    ],
    head: { row: 4, col: 4 },
    colours: { cells: '#f2efe6', head: '#2be4d0' },
  },
];
