import type { APIRoute } from 'astro';
import { upsertMembre, createOffre47Brouillon } from '../../lib/airtable';
import { str, isEmail, isBot } from '../../lib/validation';
import { FAMILLES, PUBLICS, RESEAUX_AIRTABLE, STATUT_BROUILLON } from '../../lib/theme';

export const prerender = false;

const inList = (v: string, list: readonly string[]) => (list.includes(v) ? v : '');
const num = (v: FormDataEntryValue | null): number | undefined => {
  const s = str(v, 12).replace(/[^\d.]/g, '');
  const n = Number(s);
  return s && Number.isFinite(n) && n > 0 ? n : undefined;
};

function back(error: string): Response {
  return new Response(null, { status: 303, headers: { Location: `/proposer?error=${error}` } });
}

/**
 * POST /api/offre — dépôt d'une offre au catalogue.
 * 1) upsert du membre par email (§4 — identité clé sur l'e-mail, multi-offres) ;
 * 2) création de l'offre en 📋 Brouillon dans « Offres 47 », reliée au membre.
 * Le Statut est TOUJOURS posé par le système — jamais par le déposant (§2 règle 3).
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

  // — Identité du prestataire (nécessaire pour relier l'offre à un membre) —
  const prenom = str(form.get('prenom'), 80);
  const nom = str(form.get('nom'), 80);
  const email = str(form.get('email'), 254);
  const reseau = inList(str(form.get('reseau'), 40), RESEAUX_AIRTABLE);
  const metier = str(form.get('metier'), 120);
  const consent = form.get('rgpd');

  if (!prenom || !nom || !isEmail(email)) return back('identite');
  if (consent !== 'on' && consent !== 'true') return back('rgpd');

  // — L'offre —
  const titre = str(form.get('titre'), 140);
  if (!titre) return back('titre');

  const famille = inList(str(form.get('famille'), 60), FAMILLES.map((f) => f.label));
  const format = str(form.get('format'), 80);
  const publics = form
    .getAll('public')
    .map((v) => str(v, 40))
    .filter((v) => (PUBLICS as readonly string[]).includes(v))
    .slice(0, 6);
  const modele = str(form.get('modele'), 20); // fixe | fourchette | devis

  // 1) Membre (upsert par email) → id pour relier l'offre.
  let membreId: string | null = null;
  try {
    membreId = await upsertMembre({
      nom: `${prenom} ${nom}`.trim(),
      email,
      reseau: reseau || undefined,
      metier: metier || undefined,
    });
  } catch (err) {
    console.error('[offre] upsert Membres 47 échoué:', err);
    return back('serveur');
  }

  // 2) Offre en Brouillon.
  const fields: Record<string, unknown> = {
    Titre: titre,
    Statut: STATUT_BROUILLON,
  };
  const setIf = (key: string, val: string) => { if (val) fields[key] = val; };
  setIf('Sous-titre', str(form.get('sousTitre'), 200));
  setIf('Famille', famille);
  setIf('Format', format);
  setIf('Métier', metier);
  if (reseau) fields['Réseau'] = reseau;
  if (publics.length) fields['Publics'] = publics;
  if (membreId) fields['Prestataire'] = [membreId]; // lien → Membres 47
  setIf('Description', str(form.get('description'), 2000));
  setIf('Bénéfices', str(form.get('benefices'), 1500));
  setIf('Visuel', str(form.get('visuel'), 500));
  setIf('Page détail', str(form.get('pageDetail'), 500));

  if (modele === 'fixe') {
    const p = num(form.get('prixFixe'));
    if (p) fields['Prix fixe (€)'] = p;
  } else if (modele === 'fourchette') {
    const min = num(form.get('prixPlancher'));
    const max = num(form.get('prixPlafond'));
    if (min) fields['Prix plancher (€)'] = min;
    if (max) fields['Prix plafond (€)'] = max;
  }
  setIf('Note tarifaire', str(form.get('noteTarifaire'), 200));

  try {
    await createOffre47Brouillon(fields);
  } catch (err) {
    console.error('[offre] écriture Offres 47 échouée:', err);
    return back('serveur');
  }

  return new Response(null, { status: 303, headers: { Location: '/offre-recue' } });
};
