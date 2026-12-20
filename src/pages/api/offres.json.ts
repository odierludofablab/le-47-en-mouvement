import type { APIRoute } from 'astro';
import { getVivier } from '../../lib/donnees';

export const prerender = false;

/**
 * GET /api/offres.json : le flux public des offres (lecture seule, CORS ouvert).
 * Ne sort que les offres dont « Visible » est coché, sans aucun champ interne.
 * Reprendre des offres sur un autre site suppose un partage d'intention et
 * l'accord des personnes concernées (voir /canaux).
 */
export const GET: APIRoute = async () => {
  const { offres, source } = await getVivier();
  return new Response(JSON.stringify({ ok: true, source, count: offres.length, offres }, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=60, s-maxage=60',
    },
  });
};
