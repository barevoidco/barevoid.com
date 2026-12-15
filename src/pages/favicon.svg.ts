import type { APIRoute } from 'astro';
import { standalone } from '../lib/mark';

/** The barevoid mark as the site's icon, drawn from the same geometry as the page's mark. */
export const GET: APIRoute = () =>
  new Response(standalone('barevoid', { ink: '#ff4a1f' }, { ink: '#ff5a33' }), {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
