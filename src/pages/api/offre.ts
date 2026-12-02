import type { APIRoute } from 'astro';
import { upsertMembre, createOffrePubliee } from '../../lib/airtable';
import { isBot } from '../../lib/validation';
import { lireFiche, lireOffre } from '../../lib/formulaire';

export const prerender = false;

function back(error: string): Response {
  return new Response(null, { status: 303, headers: { Location: `/proposer?error=${error}` } });
}

/**
 * POST /api/offre : dépôt d'une proposition au Vivier.
 * 1) upsert du membre par email (la fiche complète : identité, compétences, singularité) ;
 * 2) création de l'offre en PUBLICATION DIRECTE, reliée au membre.
 * Gouvernance : personne ne valide ; la modération est a posteriori
 * (notification Airtable à chaque dépôt, retrait sur demande).
 */
export const POST: APIRoute = async ({ request }) => {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return back('format');
  }

  if (isBot(form)) {
    return new Response(null, { status: 303, headers: { Location: '/offre-recue' } });
  }

  const fiche = lireFiche(form);
  if (!fiche.ok) return back('identite');
  if (!fiche.rgpd) return back('rgpd');

  const { fields, titre } = lireOffre(form);
  if (!titre) return back('titre');

  let membreId: string | null = null;
  try {
    membreId = await upsertMembre(fiche.membre);
  } catch (err) {
    console.error('[offre] upsert Membres 47 échoué:', err);
    return back('serveur');
  }
  if (membreId) fields['Prestataire'] = [membreId];

  try {
    await createOffrePubliee(fields);
  } catch (err) {
    console.error('[offre] écriture Offres 47 échouée:', err);
    return back('serveur');
  }

  return new Response(null, { status: 303, headers: { Location: '/offre-recue' } });
};
