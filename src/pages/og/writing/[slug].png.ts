import type { APIRoute, GetStaticPaths } from 'astro';
import { formatDate } from '../../../lib/date';
import { renderOg } from '../../../lib/og';
import { posts, type Post } from '../../../lib/writing';

export const getStaticPaths = (async () =>
  (await posts()).map((post) => ({ params: { slug: post.id }, props: { post } }))) satisfies GetStaticPaths;

/** A post's preview image: its title, with the date above it. */
export const GET: APIRoute<{ post: Post }> = async ({ props }) => {
  const { title, date } = props.post.data;
  const png = await renderOg({ kicker: `Writing, ${formatDate(date)}`, lines: [title] });
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
