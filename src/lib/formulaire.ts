/**
 * Lecture serveur des formulaires fiche et offre.
 * Toute valeur de choix est vérifiée contre les listes de theme.ts avant d'atteindre
 * Airtable : une valeur hors liste est écartée (elle créerait un choix parasite).
 */
import { str, isEmail } from './validation';
import {
  RESEAUX, CAUSES, POSTURES, COMPETENCES, PRATIQUES, LANGUES, LIEUX, LANGUES_OFFRE,
  TYPES_COACHING, FAMILLES_SOIN, MODALITES, PUBLICS, FORMATS, TARIFICATIONS,
  POSTURES_COACHING, POSTURES_SOIN, POSTURES_MODALITES,
  MAX_TITRE, MAX_SOUS_TITRE, MAX_DESCRIPTION, MAX_RAISON, MAX_INGREDIENTS, MAX_REFERENCES, MAX_STRUCTURE,
} from './theme';
import { urlImage } from './offres';
import type { FicheInput } from './donnees';

function multi(form: FormData, name: string, permises: readonly string[], max = 60): string[] {
  const vues = new Set<string>();
  for (const v of form.getAll(name)) {
    const s = str(v, 300);
    if (s && permises.includes(s)) vues.add(s);
    if (vues.size >= max) break;
  }
  // Ordre de la liste de référence, pas celui de l'envoi.
  return permises.filter((p) => vues.has(p));
}

export const coche = (form: FormData, name: string): boolean => {
  const v = form.get(name);
  return v === 'on' || v === 'true';
};

export interface FicheLue {
  fiche: FicheInput;
  ok: boolean;
  rgpd: boolean;
}

/**
 * `portesPermises` : ids des portes d'entrée proposées dans le formulaire.
 * Les sous-catégories d'une catégorie décochée sont écartées ; une sous-catégorie
 * cochée entraîne sa catégorie.
 */
export function lireFiche(form: FormData, portesPermises: string[]): FicheLue {
  const prenom = str(form.get('prenom'), 80);
  const nom = str(form.get('nom'), 80);
  const email = str(form.get('email'), 254).toLowerCase();

  const competences: Record<string, string[]> = {};
  const categories: string[] = [];
  const cochees = multi(form, 'categories', COMPETENCES.map((c) => c.categorie));
  COMPETENCES.forEach((c, i) => {
    const active = cochees.includes(c.categorie);
    competences[c.champ] = active ? multi(form, 'sous' + i, c.sous) : [];
    if (active) categories.push(c.categorie);
  });

  const ingredients = str(form.get('ingredients'), MAX_INGREDIENTS)
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .join('\n');

  const fiche: FicheInput = {
    prenom,
    nom,
    email,
    metier: str(form.get('metier'), 120),
    langues: multi(form, 'langues', LANGUES),
    lieux: multi(form, 'lieux', LIEUX),
    reseaux: multi(form, 'reseaux', RESEAUX),
    causes: multi(form, 'causes', CAUSES),
    postures: multi(form, 'postures', POSTURES),
    categories,
    competences,
    pratiques: multi(form, 'pratiques', PRATIQUES),
    portes: multi(form, 'portes', portesPermises),
    raison: str(form.get('raison'), MAX_RAISON),
    ingredients,
    references: str(form.get('references'), MAX_REFERENCES),
    ficheVisible: coche(form, 'ficheVisible'),
    emailVisible: coche(form, 'emailVisible'),
    intentionFaite: coche(form, 'intention'),
  };

  return { fiche, ok: Boolean(prenom && nom && isEmail(email)), rgpd: coche(form, 'rgpd') };
}

/** Champs Airtable d'une offre (« Visible » et « Prestataire » sont posés par le serveur). */
export function lireOffreForm(form: FormData): { fields: Record<string, unknown>; titre: string } {
  const titre = str(form.get('titre'), MAX_TITRE);
  const postures = multi(form, 'posturesOffre', POSTURES);
  const concerne = (declencheurs: string[]) => postures.some((p) => declencheurs.includes(p));
  const tarif = str(form.get('tarification'), 30);
  const langue = str(form.get('langueOffre'), 30);

  const fields: Record<string, unknown> = {
    Titre: titre,
    'Sous-titre': str(form.get('sousTitre'), MAX_SOUS_TITRE),
    Description: str(form.get('description'), MAX_DESCRIPTION),
    "Postures de l'offre": postures,
    // Les précisions ne valent que si une posture qui les appelle est cochée.
    'Type de coaching': concerne(POSTURES_COACHING) ? multi(form, 'typesCoaching', TYPES_COACHING) : [],
    'Famille de soin': concerne(POSTURES_SOIN) ? multi(form, 'famillesSoin', FAMILLES_SOIN) : [],
    'Modalités': concerne(POSTURES_MODALITES) ? multi(form, 'modalites', MODALITES) : [],
    'Publics visés': multi(form, 'publics', PUBLICS),
    "Format de l'intervention": multi(form, 'formats', FORMATS),
    'Type de tarification': (TARIFICATIONS as readonly string[]).includes(tarif) ? tarif : '',
    "Langue de l'offre": (LANGUES_OFFRE as readonly string[]).includes(langue) ? langue : '',
    "Structure qui porte l'offre": str(form.get('structure'), MAX_STRUCTURE),
    Visuel: urlImage(str(form.get('visuel'), 500)) ?? '',
  };
  return { fields, titre };
}
