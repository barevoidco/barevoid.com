import type { APIRoute } from 'astro';
import { ON_DARK, ON_LIGHT, standalone } from '../lib/mark';

/** The barevoid mark as the site's icon, drawn from the same geometry as the page's mark. */
export const GET: APIRoute = () =>
  new Response(standalone('barevoid', ON_LIGHT, ON_DARK), {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
