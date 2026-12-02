import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://barevoid.com',
  integrations: [sitemap()],
});
