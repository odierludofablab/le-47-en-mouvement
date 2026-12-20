/** Les messages du Vivier (§5.3 du brief) : lien personnel, bienvenue, dépôt (mainteneurs). */
import { envoyer } from './brevo';
import { env } from './env';
import { lienAirtable } from './airtable';
import { t, chemin, type Locale } from '../i18n';

/** Adresse publique du site : SITE_URL, sinon l'origine de la requête. */
export function siteUrl(request?: Request): string {
  const v = env('SITE_URL');
  if (v) return v.replace(/\/+$/, '');
  if (request) return new URL(request.url).origin;
  return 'https://le-vivier-47.netlify.app';
}

export function lienPersonnel(cle: string, locale: Locale, request?: Request): string {
  return siteUrl(request) + chemin('/ma-fiche', locale) + '?k=' + cle;
}

interface Personne { prenom: string; nomComplet: string; email: string }

export async function envoyerLien(p: Personne, cle: string, locale: Locale, request?: Request): Promise<void> {
  await envoyer({
    a: [{ email: p.email, nom: p.nomComplet }],
    objet: t('email.lien.objet', locale),
    paragraphes: [
      t('email.bonjour', locale, { prenom: p.prenom || p.nomComplet }),
      t('email.lien.corps1', locale),
      lienPersonnel(cle, locale, request),
      t('email.lien.corps2', locale),
      t('email.signature', locale),
    ],
  });
}

export async function envoyerBienvenue(p: Personne, cle: string, locale: Locale, request?: Request): Promise<void> {
  await envoyer({
    a: [{ email: p.email, nom: p.nomComplet }],
    objet: t('email.bienvenue.objet', locale),
    paragraphes: [
      t('email.bonjour', locale, { prenom: p.prenom || p.nomComplet }),
      t('email.bienvenue.corps1', locale),
      lienPersonnel(cle, locale, request),
      t('email.bienvenue.corps2', locale),
      t('email.signature', locale),
    ],
  });
}

function mainteneurs(): { email: string }[] {
  return (env('MAINTAINERS_EMAILS') ?? '')
    .split(',')
    .map((e) => e.trim())
    .filter(Boolean)
    .map((email) => ({ email }));
}

/** Notification de dépôt : toujours en français, pour les personnes qui maintiennent l'outil. */
export async function notifierFiche(
  f: { id: string; prenom: string; nomComplet: string; metier: string; visible: boolean },
  lienPublic: string,
): Promise<void> {
  const a = mainteneurs();
  if (!a.length) return;
  await envoyer({
    a,
    objet: 'Vivier · nouvelle fiche : ' + f.nomComplet,
    paragraphes: [
      'Une fiche vient d\'être créée dans le Vivier du 47.',
      'Personne : ' + f.nomComplet + (f.metier ? '\nMétier : ' + f.metier : '') +
        '\nFiche affichée : ' + (f.visible ? 'oui' : 'non'),
      'Dans Airtable :',
      lienAirtable('amis', f.id),
      'Sur le site :',
      lienPublic,
    ],
  });
}

export async function notifierOffre(
  o: { id: string; titre: string; sousTitre: string },
  auteur: string,
  lienPublic: string,
): Promise<void> {
  const a = mainteneurs();
  if (!a.length) return;
  await envoyer({
    a,
    objet: 'Vivier · nouvelle offre : ' + o.titre + ' (' + auteur + ')',
    paragraphes: [
      'Une offre vient d\'être déposée dans le Vivier du 47. Elle est en ligne.',
      'Titre : ' + o.titre + (o.sousTitre ? '\nSous-titre : ' + o.sousTitre : '') + '\nPar : ' + auteur,
      'Dans Airtable :',
      lienAirtable('offres', o.id),
      'Sur le site :',
      lienPublic,
    ],
  });
}
