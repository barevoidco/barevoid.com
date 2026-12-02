import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    /** A draft builds in development only; it never reaches the site, the feed or the sitemap. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing };
