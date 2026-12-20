import type { APIRoute } from 'astro';
import { getVivier } from '../../lib/donnees';
import { offrePourFlux, reponseJson } from '../../lib/flux';
import { siteUrl } from '../../lib/emails';

import { compter } from '../../lib/usage';

export const prerender = false;

/**
 * GET /api/offres.json : le flux public des offres (lecture seule, CORS ouvert).
 * Ne sort que les offres dont « Visible » est coché, sans aucun champ interne.
 * `?porte=<slug>` ne garde que les offres des personnes rattachées à cette porte d'entrée.
 * Reprendre des offres sur un autre site suppose un partage d'intention et
 * l'accord des personnes concernées (voir /portes).
 */
export const GET: APIRoute = async (ctx) => {
  const { request, url } = ctx;
  compter(ctx, 'flux-offres', '-');
  const { offres, source } = await getVivier();
  const porte = url.searchParams.get('porte');
  const choisies = porte ? offres.filter((o) => o.portes.includes(porte)) : offres;
  const origine = siteUrl(request);
  return reponseJson({
    ok: true,
    source,
    count: choisies.length,
    offres: choisies.map((o) => offrePourFlux(o, origine)),
  });
};
