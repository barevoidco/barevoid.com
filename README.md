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
definition; the header mark, the favicon and the large mark in the open
source band all come from it.

**Page.** The page is the void: near-black surfaces inside one frame of
hairlines, the way the mark's cells sit in the gaps between them. Sections are
split by hairlines, not cards or shadows. Products keep their own colours on
the page (zelk's mark in Bone and Ion).

**Colour.**

| Name          | Hex       | Use                                         |
| ------------- | --------- | ------------------------------------------- |
| Ground        | `#08090B` | page background                             |
| Panel         | `#0E1013` | cards and the terminal                      |
| Line          | `#1F232A` | hairlines                                   |
| Text          | `#ECEEF1` | text                                        |
| Muted         | `#959CA6` | secondary text                              |
| Void          | `#002FA7` | large brand surfaces: the open source band, the block behind the terminal |
| Void on dark  | `#6C86FF` | the mark, links, focus, selected tabs       |
| Bone          | `#ECEEEC` | primary buttons                             |
| Amber         | `#F2B33D` | pre-release status                          |

Void is an ultramarine after Yves Klein's blue and his 1958 exhibition *Le
Vide*. It is the one brand colour; use it where the brand speaks or where
something can be acted on, never as decoration. The tokens live in
[`src/styles/tokens.css`](src/styles/tokens.css).

**Type.** [Archivo](https://github.com/Omnibus-Type/Archivo) for everything
read, set tight in headings; its expanded width (125%) is kept for the
wordmark. [JetBrains Mono](https://www.jetbrains.com/lp/mono/) for code,
commands and specs. The wordmark is always lowercase: `barevoid`.

**Voice.** Plain and specific. "The rest is void." is the line: barevoid's
tools do their one job and leave the rest to you.

## License

MIT, see [LICENSE](LICENSE). Archivo and JetBrains Mono are under the SIL Open
Font License 1.1.
