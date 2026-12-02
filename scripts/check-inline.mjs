// Fails when a built page carries an inline <script> or <style> block, or
// loads a script or stylesheet from another origin. The site's
// Content-Security-Policy (public/_headers) allows only this site's own
// files, so either would be blocked in the browser without any build error.
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = process.argv[2] ?? 'dist';

async function* html(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* html(path);
    else if (entry.name.endsWith('.html')) yield path;
  }
}

const problems = [];
for await (const file of html(root)) {
  const page = await readFile(file, 'utf8');
  for (const tag of page.match(/<script\b[^>]*>[\s\S]*?<\/script>/g) ?? []) {
    const src = /\bsrc="([^"]*)"/.exec(tag)?.[1];
    if (!src) problems.push(`${file}: inline <script>`);
    else if (/^(https?:)?\/\//.test(src)) problems.push(`${file}: script from another origin, ${src}`);
  }
  if (/<style\b/.test(page)) problems.push(`${file}: inline <style> block`);
  for (const href of page.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]*)"/g)) {
    if (/^(https?:)?\/\//.test(href[1])) problems.push(`${file}: stylesheet from another origin, ${href[1]}`);
  }
}

if (problems.length > 0) {
  console.error(`The Content-Security-Policy would block these:\n${problems.map((p) => `  ${p}`).join('\n')}`);
  process.exit(1);
}
console.log('check-inline: no inline scripts or styles, nothing loaded from other origins');
