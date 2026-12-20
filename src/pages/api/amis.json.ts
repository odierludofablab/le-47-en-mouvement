import type { APIRoute } from 'astro';
import { getVivier } from '../../lib/donnees';
import { amiPourFlux, reponseJson } from '../../lib/flux';
import { siteUrl } from '../../lib/emails';

import { compter } from '../../lib/usage';

export const prerender = false;

/**
 * GET /api/amis.json : le flux public des fiches (lecture seule, CORS ouvert).
 * Ne sort que les fiches dont « Fiche visible sur le site » est coché ; l'e-mail
 * n'apparaît que si « Email visible » est coché. `?porte=<slug>` ne garde que les
 * personnes rattachées à cette porte d'entrée.
 */
export const GET: APIRoute = async (ctx) => {
  const { request, url } = ctx;
  compter(ctx, 'flux-amis', '-');
  const { amis, source } = await getVivier();
  const porte = url.searchParams.get('porte');
  const choisis = porte ? amis.filter((a) => a.portes.some((p) => p.slug === porte)) : amis;
  const origine = siteUrl(request);
  return reponseJson({
    ok: true,
    source,
    count: choisis.length,
    amis: choisis.map((a) => amiPourFlux(a, origine)),
  });
};
