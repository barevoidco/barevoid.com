import type { APIRoute } from 'astro';
import { standalone } from '../lib/mark';

/** The barevoid mark as the site's icon, drawn from the same geometry as the page's mark. */
export const GET: APIRoute = () =>
  new Response(standalone('barevoid', { ink: '#0b0b0c', dot: '#ff4a1f' }, { ink: '#f3f3f0', dot: '#ff5a33' }), {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
