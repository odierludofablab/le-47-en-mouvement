import type { APIRoute } from 'astro';
import { enregistrerFiche } from '../../lib/donnees';
import { isBot } from '../../lib/validation';
import { lireFiche } from '../../lib/formulaire';

export const prerender = false;

const vers = (location: string) => new Response(null, { status: 303, headers: { Location: location } });

/**
 * POST /api/accueil : crée une fiche, ou complète celle qui porte déjà cet e-mail.
 * Le consentement RGPD est obligatoire ; l'affichage de la fiche et celui de
 * l'e-mail sont deux choix distincts, décochés par défaut.
 */
export const POST: APIRoute = async ({ request }) => {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return vers('/rejoindre?error=format');
  }
  if (isBot(form)) return vers('/merci');

  const fiche = lireFiche(form);
  if (!fiche.ok) return vers('/rejoindre?error=champs');
  if (!fiche.rgpd) return vers('/rejoindre?error=rgpd');

  try {
    await enregistrerFiche(fiche.membre);
  } catch (err) {
    console.error('[accueil] écriture de la fiche échouée :', err);
    return vers('/rejoindre?error=serveur');
  }
  return vers('/merci');
};
