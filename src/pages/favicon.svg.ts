import type { APIRoute } from 'astro';
import { frame } from '../lib/grid';
import { standalone } from '../lib/svg';

/** The barevoid mark as the site's icon, built from the same grid as the page's mark. */
export const GET: APIRoute = () =>
  new Response(standalone(frame(), 'barevoid', '#002fa7', '#7d95ff'), {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
