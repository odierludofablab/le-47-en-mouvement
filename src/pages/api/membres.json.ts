import type { APIRoute } from 'astro';
import { getVivier } from '../../lib/donnees';

export const prerender = false;

/**
 * GET /api/membres.json : le flux public des fiches (lecture seule, CORS ouvert).
 * Ne sort que les fiches dont « Fiche visible sur le site » est coché ;
 * l'e-mail n'apparaît que si « Email visible » est coché.
 */
export const GET: APIRoute = async () => {
  const { amis, source } = await getVivier();
  return new Response(JSON.stringify({ ok: true, source, count: amis.length, membres: amis }, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=60, s-maxage=60',
    },
  });
};
