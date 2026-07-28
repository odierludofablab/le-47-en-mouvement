import type { APIRoute } from 'astro';
import { getOffresPubliables } from '../../lib/airtable';
import { parseFilters, applyFilters, sortOffres, hasAnyFilter } from '../../lib/filter';

export const prerender = false;

/**
 * GET /api/offres — lecture fusionnée (Offres 47 + Offres ADNV synchro),
 * filtrée par Statut côté serveur (§2 règle 2). Renvoie un JSON minimal :
 * aucun champ interne ne transite jamais.
 * Filtres identiques à la page : ?fam=&res=&pub=&q=
 */
export const GET: APIRoute = async ({ url }) => {
  const { offres, source } = await getOffresPubliables();
  const filters = parseFilters(url.searchParams);
  const result = sortOffres(hasAnyFilter(filters) ? applyFilters(offres, filters) : offres);

  return new Response(
    JSON.stringify({ ok: true, source, count: result.length, offres: result }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        // cache court : la donnée reste fraîche sans redéploiement (§3)
        'Cache-Control': 'public, max-age=60, s-maxage=60',
      },
    }
  );
};
