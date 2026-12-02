# barevoid.com

The website of barevoid, an independent maker of developer tools and AI
infrastructure. A static [Astro](https://astro.build) site in strict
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

barevoid is the maker; its products each have a site and an identity of their
own. barevoid.com is about the company, and lists products as an index that
links out.

**Mark.** A lowercase b whose bowl holds the void, a round counter, with one
dot at its centre. The dot is the only colour in the brand. The geometry is a
few constants in [`src/lib/mark.ts`](src/lib/mark.ts), with tests that keep
the dot centred and the bowl wall even; the header mark, the 404 page and
the favicon are all drawn from it. The dot also stands alone as the full stop
of the hero's "The rest is void." Never redraw the mark by hand.

**Colour.** Dark only.

| Name   | Hex       | Use                                              |
| ------ | --------- | ------------------------------------------------ |
| Ground | `#0B0B0C` | page background                                  |
| Panel  | `#111113` | the zelk teaser                                  |
| Line   | `#222226` | hairlines between sections and cells             |
| Text   | `#F3F3F0` | text, the mark, primary buttons                  |
| Muted  | `#A3A39D` | secondary text                                   |
| Signal | `#FF5A33` | the dot and the headline's full stop; status, focus and the email underline |

Signal is the one colour: it marks what is live, focused or the next step,
never decoration. Products keep their own colours on the page (zelk's mark and
teaser use zelk's Bone and Ion) and barevoid never borrows them. The tokens
live in [`src/styles/tokens.css`](src/styles/tokens.css).

**Texture.** The ground carries a fine grain. The hero carries a field of
dots, the mark's dot repeated as a texture, fading out before it reaches the
headline; on a desktop, the dots near the pointer light up in Signal. Both
are static for readers who prefer reduced motion.

**Type.** [Hanken Grotesk](https://github.com/marcologous/hanken-grotesk) for
everything read; the wordmark is Hanken Grotesk 600, always lowercase:
`barevoid`. [JetBrains Mono](https://www.jetbrains.com/lp/mono/) for code and
small technical labels, with ligatures off.

**Voice.** Plain and specific. "The rest is void." is the line: barevoid's
tools do their one job and leave the rest to you.

## License

MIT, see [LICENSE](LICENSE). Hanken Grotesk and JetBrains Mono are under the SIL
Open Font License 1.1.
