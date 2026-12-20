import type { APIRoute } from 'astro';
import { enregistrerFiche, creerOffre } from '../../lib/donnees';
import { isBot } from '../../lib/validation';
import { lireFiche, lireOffre } from '../../lib/formulaire';

export const prerender = false;

const vers = (location: string) => new Response(null, { status: 303, headers: { Location: location } });

/**
 * POST /api/offre : dépôt d'une offre.
 * 1) la fiche est créée (ou complétée) à partir de l'e-mail ;
 * 2) l'offre est créée, reliée à la fiche, et visible aussitôt (publication directe :
 *    personne ne valide, la modération se fait après coup par la case « Visible »).
 */
export const POST: APIRoute = async ({ request }) => {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return vers('/proposer?error=format');
  }
  if (isBot(form)) return vers('/offre-recue');

  const fiche = lireFiche(form);
  if (!fiche.ok) return vers('/proposer?error=identite');
  if (!fiche.rgpd) return vers('/proposer?error=rgpd');

  const { fields, titre } = lireOffre(form);
  if (!titre) return vers('/proposer?error=titre');

  try {
    const amiId = await enregistrerFiche(fiche.membre);
    await creerOffre(fields, amiId);
  } catch (err) {
    console.error("[offre] écriture échouée :", err);
    return vers('/proposer?error=serveur');
  }
  return vers('/offre-recue');
};
