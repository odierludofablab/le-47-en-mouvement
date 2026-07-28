import type { APIRoute } from 'astro';
import { upsertMembre } from '../../lib/airtable';
import { str, isEmail, isBot } from '../../lib/validation';
import { RESEAUX_AIRTABLE } from '../../lib/theme';

export const prerender = false;

/** N'accepte que les réseaux connus (évite de créer une option Airtable parasite). */
function reseauKnown(v: string): string {
  return (RESEAUX_AIRTABLE as readonly string[]).includes(v) ? v : '';
}

function back(error: string): Response {
  return new Response(null, { status: 303, headers: { Location: `/rejoindre?error=${error}` } });
}

/**
 * POST /api/accueil — crée (ou réutilise) une fiche dans « Membres 47 ».
 * Écrit uniquement les champs du schéma : Nom, Email, Réseau, Métier,
 * Statut de validation. Le consentement RGPD est obligatoire (§2 règle 6).
 */
export const POST: APIRoute = async ({ request }) => {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return back('format');
  }

  // Anti-spam : honeypot silencieux (on répond « ok » sans rien écrire).
  if (isBot(form)) {
    return new Response(null, { status: 303, headers: { Location: '/merci' } });
  }

  const prenom = str(form.get('prenom'), 80);
  const nom = str(form.get('nom'), 80);
  const email = str(form.get('email'), 254);
  const reseau = reseauKnown(str(form.get('reseau'), 40));
  const metier = str(form.get('metier'), 120);
  const consent = form.get('rgpd');

  if (!prenom || !nom || !isEmail(email)) return back('champs');
  if (consent !== 'on' && consent !== 'true') return back('rgpd');

  try {
    await upsertMembre({
      nom: `${prenom} ${nom}`.trim(),
      email,
      reseau: reseau || undefined,
      metier: metier || undefined,
    });
  } catch (err) {
    console.error('[accueil] écriture Membres 47 échouée:', err);
    return back('serveur');
  }

  return new Response(null, { status: 303, headers: { Location: '/merci' } });
};
