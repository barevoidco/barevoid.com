import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'writing'>;

/** Returns the posts to publish, newest first. Drafts are left out of production builds. */
export async function posts(): Promise<Post[]> {
  const all = await getCollection('writing', (p) => import.meta.env.DEV || !p.data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
