import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://barevoid.com',
  integrations: [sitemap()],
  // Ship every script and stylesheet as its own file rather than inline in
  // the page, so the Content-Security-Policy in public/_headers can allow
  // scripts from this site's own files only. scripts/check-inline.mjs fails
  // the build if an inline script or stylesheet comes back.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
