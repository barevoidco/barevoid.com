import type { Cell } from '../lib/grid';

/** The colours a product mark is drawn in on one kind of background. */
export interface MarkColours {
  readonly cells: string;
  readonly head: string;
}

/** Something barevoid makes, as the site lists it. */
export interface Product {
  readonly name: string;
  readonly summary: string;
  readonly detail: string;
  readonly status: string;
  /** Where to read more; absent until the product has a public home. */
  readonly href?: string;
  /** The cells of the 5x5 grid the product's mark fills, in drawing order. */
  readonly mark: readonly Cell[];
  /** The mark's last cell, drawn in the head colour. */
  readonly head: Cell;
  readonly light: MarkColours;
  readonly dark: MarkColours;
}

const row = (r: number, from: number, to: number): Cell[] =>
  Array.from({ length: to - from + 1 }, (_, i) => ({ row: r, col: from + i }));

export const products: readonly Product[] = [
  {
    name: 'zelk',
    summary: 'An embeddable agent loop for Go.',
    detail:
      'zelk runs the loop of a coding agent: the model, its tools and the record of what happened. The program it runs in decides the rest, from storage and isolation to scheduling and transport.',
    status: 'In development, not yet released.',
    mark: [
      ...row(0, 0, 4),
      { row: 1, col: 3 },
      { row: 2, col: 2 },
      { row: 3, col: 1 },
      ...row(4, 0, 3),
    ],
    head: { row: 4, col: 4 },
    light: { cells: '#0f0f0d', head: '#00756a' },
    dark: { cells: '#f2efe6', head: '#2be4d0' },
  },
];
