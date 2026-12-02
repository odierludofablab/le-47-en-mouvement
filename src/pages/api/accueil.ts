import type { APIRoute } from 'astro';
import { upsertMembre } from '../../lib/airtable';
import { isBot } from '../../lib/validation';
import { lireFiche } from '../../lib/formulaire';

export const prerender = false;

function back(error: string): Response {
  return new Response(null, { status: 303, headers: { Location: `/rejoindre?error=${error}` } });
}

/**
 * POST /api/accueil : crée ou met à jour une fiche « Membres 47 » (upsert par email).
 * Le consentement RGPD est obligatoire ; la visibilité annuaire et l'affichage
 * de l'email sont des opt-in distincts.
 */
export const POST: APIRoute = async ({ request }) => {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return back('format');
  }

  if (isBot(form)) {
    return new Response(null, { status: 303, headers: { Location: '/merci' } });
  }

  const fiche = lireFiche(form);
  if (!fiche.ok) return back('champs');
  if (!fiche.rgpd) return back('rgpd');

  try {
    await upsertMembre(fiche.membre);
  } catch (err) {
    console.error('[accueil] écriture Membres 47 échouée:', err);
    return back('serveur');
  }

  return new Response(null, { status: 303, headers: { Location: '/merci' } });
};
