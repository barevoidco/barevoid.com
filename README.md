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

**Mark.** Breach is an open ring with a Signal orange dot just beyond the gap. The header, favicon, 404,
social cards and downloads use the geometry in [mark.ts](src/lib/mark.ts).

**Colour.** Signal orange and off-white on near-black. The palette
lives in [tokens.css](src/styles/tokens.css). The terminal keeps zelk’s own
dark background and Ion accent.

**Hero.** The [construction drawing](src/components/Blueprint.astro) projects
the ring into three dimensions. Its flat view uses the same geometry as the header.

**Type.** [Hanken Grotesk](https://github.com/marcologous/hanken-grotesk) for
everything read; the wordmark is Hanken Grotesk 700, always lowercase:
`barevoid`. [JetBrains Mono](https://www.jetbrains.com/lp/mono/) for code and
small technical labels, with ligatures off.

**Voice.** Plain and specific. "The rest is void." is the line: barevoid's
tools do their one job and leave the rest to you.

## Security

See [SECURITY.md](SECURITY.md) to report a problem privately.

## License

MIT, see [LICENSE](LICENSE). Hanken Grotesk and JetBrains Mono are under the SIL
Open Font License 1.1.
