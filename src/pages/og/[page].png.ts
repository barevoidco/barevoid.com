import type { APIRoute, GetStaticPaths } from 'astro';
import { renderOg, type OgCard } from '../../lib/og';

/** The preview images for the site's fixed pages, by name. */
const cards: Record<string, OgCard> = {
  home: { kicker: 'Start with nothing. Build what matters.', lines: ['The rest', 'is void'] },
  writing: { kicker: 'barevoid', lines: ['Writing'] },
  brand: { kicker: 'barevoid', lines: ['Brand'] },
};

export const getStaticPaths = (() => Object.keys(cards).map((page) => ({ params: { page } }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) => {
  const card = cards[params.page ?? ''];
  if (!card) return new Response('no preview image by that name', { status: 404 });
  return new Response(await renderOg(card), { headers: { 'Content-Type': 'image/png' } });
};
