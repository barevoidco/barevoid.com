# barevoid.com

The website of barevoid, maker of [zelk](https://github.com/barevoidco) and the
software that follows it. A static [Astro](https://astro.build) site in strict
TypeScript.

## Development

Needs Node.js 22.23.4 or later.

```sh
npm install
npm run dev       # http://localhost:4321
npm test          # unit tests (Vitest)
npm run build     # type-check, test and build into dist/
npm run preview   # serve dist/
```

`npm run build` fails on any type error or failing test.

## Identity

barevoid's identity is empty space. Its products each keep their own look;
what they share is the grid their marks are drawn on.

**Mark.** Every barevoid mark sits on a 5×5 grid of square cells with a gap of
one seventh of a cell. A product mark fills some of the cells (zelk's draws a
Z, its last cell lit). The barevoid mark is the grid's 16 edge cells around an
empty middle. `frame()` in [`src/lib/grid.ts`](src/lib/grid.ts) is the one
definition; the page mark, the favicon and the hero all come from it. The
hero is the mark at page scale, with the statement in the empty middle.

**Colour.**

| Name    | Hex       | Use                                        |
| ------- | --------- | ------------------------------------------ |
| Plaster | `#ECEEEC` | page background                            |
| Ink     | `#15171B` | text                                       |
| Slate   | `#5B6068` | secondary text                             |
| Void    | `#002FA7` | the mark, the hero's cells, links on light |

Void is an ultramarine after Yves Klein's blue and his 1958 exhibition *Le
Vide*. In dark mode the background is `#0E1014`, text `#E4E6E4`, secondary
text `#9AA0A8`, and links and small marks use the lighter `#7D95FF`; large
Void surfaces stay `#002FA7`. The tokens live in
[`src/styles/tokens.css`](src/styles/tokens.css).

**Type.** One family, [Archivo](https://github.com/Omnibus-Type/Archivo), in
two widths: expanded (125%) for the wordmark and headings, normal for reading.
The wordmark is always lowercase: `barevoid`.

## License

MIT, see [LICENSE](LICENSE). Archivo is under the SIL Open Font License 1.1.
