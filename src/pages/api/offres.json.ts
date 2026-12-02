import type { APIRoute } from 'astro';
import { getOffresPubliables } from '../../lib/airtable';

export const prerender = false;

/**
 * GET /api/offres.json : le flux public du Vivier (lecture seule, CORS ouvert).
 * Ne sort que les propositions publiées, en JSON minimal : aucun champ interne.
 * C'est l'API sur laquelle les canaux construisent leur vitrine : son usage
 * suppose un partage d'intention et le consentement des personnes concernées
 * (voir /canaux).
 */
export const GET: APIRoute = async () => {
  const { offres, source } = await getOffresPubliables();
  return new Response(JSON.stringify({ ok: true, source, count: offres.length, offres }, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=60, s-maxage=60',
    },
  });
};
