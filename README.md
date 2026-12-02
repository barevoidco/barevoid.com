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

## What the build makes

Everything is static, generated at build time into `dist/`:

- **Pages:** the home page, `/writing/` and one page per post, `/brand/`, and
  a 404 page.
- **Feeds:** `/rss.xml` for writing, and `/sitemap-index.xml`, which
  `robots.txt` names.
- **Images:** a social preview for each page under `/og/`
  ([`src/lib/og.ts`](src/lib/og.ts)), the brand files under `/brand/`
  ([`src/lib/brand.ts`](src/lib/brand.ts)) and `/favicon.svg`, all drawn
  from the mark's geometry in [`src/lib/mark.ts`](src/lib/mark.ts). The
  wordmark in generated images is real Hanken Grotesk, turned into outlines.

## Writing

A post is a Markdown file in [`src/content/writing/`](src/content/writing/);
its file name is its address. The front matter needs a title, a one-line
description and a date:

```md
---
title: Start with nothing
description: Why barevoid is called barevoid, and what it is for.
date: 2026-12-02
draft: true   # optional: shown by npm run dev, left out of the build
---
```

The post appears on `/writing/`, among the latest three on the home page, in
the feed and the sitemap, with its own preview image.

## CI and deploying

Every push and pull request runs [CI](.github/workflows/ci.yml) on
GitHub-hosted runners: the type check, the tests, the build and an audit of
production dependencies. Dependabot proposes dependency and Action updates
weekly.

Cloudflare Pages builds and deploys `main` on its own, from its Git
integration, and builds a preview for each pull request. Its build command
runs the same type check and tests, so a commit that fails them is never
deployed.

| Setting          | Value           |
| ---------------- | --------------- |
| Build command    | `npm run build` |
| Output directory | `dist`          |
| Node version     | `.node-version` |

The free plan covers it: unlimited static requests and bandwidth, and a
custom domain. barevoid.com is on Cloudflare already, so pointing it at the
project is one step in the Pages dashboard (Custom domains).

## Identity

barevoid is the maker; its products each have a site and an identity of their
own. barevoid.com is about barevoid itself, and lists products as an index that
links out.

**Mark.** A lowercase b whose bowl holds the void, a round counter, with one
dot at its centre. The dot is the only colour in the brand. The geometry is a
few constants in [`src/lib/mark.ts`](src/lib/mark.ts), with tests that keep
the dot centred and the bowl wall even; the header mark, the 404 page,
the favicon and the hero's void are all drawn from it. The dot also stands alone as the full stop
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

**Background.** Only the hero has one: the void, two hairline circles in
the mark's proportion (the inner is to the outer as the dot is to the
counter), running off the right edge. It scrolls away with the hero, and
every section after it stays bare: the rest is void. The preview images
carry the same circles.

**Type.** [Hanken Grotesk](https://github.com/marcologous/hanken-grotesk) for
everything read; the wordmark is Hanken Grotesk 600, always lowercase:
`barevoid`. [JetBrains Mono](https://www.jetbrains.com/lp/mono/) for code and
small technical labels, with ligatures off.

**Voice.** Plain and specific. "The rest is void." is the line: barevoid's
tools do their one job and leave the rest to you.

## Security

See [SECURITY.md](SECURITY.md) to report a problem privately.

## License

MIT, see [LICENSE](LICENSE). Hanken Grotesk and JetBrains Mono are under the SIL
Open Font License 1.1.
