import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { posts } from '../lib/writing';

/** The writing feed, newest first. */
export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('the RSS feed needs `site` set in astro.config.ts');
  return rss({
    title: 'barevoid',
    description: 'Notes from barevoid on building software from first principles.',
    site,
    items: (await posts()).map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/writing/${p.id}/`,
    })),
  });
};
