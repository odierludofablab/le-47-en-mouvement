import type { APIRoute } from 'astro';
import { getMembresVisibles } from '../../lib/airtable';

export const prerender = false;

/**
 * GET /api/membres.json : l'annuaire public du Vivier (lecture seule, CORS ouvert).
 * Ne sort que les fiches dont « Fiche visible sur le site » est coché ;
 * l'email n'apparaît que si « Email visible » est coché (opt-in).
 */
export const GET: APIRoute = async () => {
  const { membres, source } = await getMembresVisibles();
  return new Response(JSON.stringify({ ok: true, source, count: membres.length, membres }, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=60, s-maxage=60',
    },
  });
};
