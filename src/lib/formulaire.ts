/** Lecture serveur des formulaires fiche + offre : toute valeur de choix est vérifiée contre les listes de theme.ts. */
import { str, isEmail } from './validation';
import {
  RESEAUX, CAUSES, POSTURES, COMPETENCES, PRATIQUES,
  TYPES_COACHING, FAMILLES_SOIN, MODALITES, PUBLICS, FORMATS, TARIFICATIONS,
  MAX_TITRE, MAX_SOUS_TITRE, MAX_DESCRIPTION, MAX_RAISON,
} from './theme';
import type { FicheInput } from './donnees';

function multi(form: FormData, name: string, allowed: readonly string[], max = 60): string[] {
  const seen = new Set<string>();
  for (const v of form.getAll(name)) {
    const s = str(v, 300);
    if (s && allowed.includes(s)) seen.add(s);
    if (seen.size >= max) break;
  }
  return [...seen];
}

const coche = (form: FormData, name: string): boolean => {
  const v = form.get(name);
  return v === 'on' || v === 'true';
};

export interface FicheLue {
  membre: FicheInput;
  email: string;
  ok: boolean;
  rgpd: boolean;
}

/** Blocs ① identité + ② compétences + singularité + visibilité. */
export function lireFiche(form: FormData): FicheLue {
  const prenom = str(form.get('prenom'), 80);
  const nom = str(form.get('nom'), 80);
  const email = str(form.get('email'), 254);

  const competences: Record<string, string[]> = {};
  COMPETENCES.forEach((c, i) => {
    const vals = multi(form, `sous${i}`, c.sous);
    if (vals.length) competences[c.champ] = vals;
  });
  // Une sous-catégorie cochée implique sa catégorie (cohérence de la matrice).
  const categories = new Set(multi(form, 'categories', COMPETENCES.map((c) => c.categorie)));
  COMPETENCES.forEach((c) => {
    if (competences[c.champ]?.length) categories.add(c.categorie);
  });

  const membre: FicheInput = {
    prenom,
    nom,
    email,
    metier: str(form.get('metier'), 120),
    reseaux: multi(form, 'reseaux', RESEAUX),
    causes: multi(form, 'causes', CAUSES),
    postures: multi(form, 'postures', POSTURES),
    categories: [...categories],
    competences,
    pratiques: multi(form, 'pratiques', PRATIQUES),
    raison: str(form.get('raison'), MAX_RAISON),
    ingredients: str(form.get('ingredients'), 400),
    references: str(form.get('references'), 200),
    ficheVisible: coche(form, 'ficheVisible'),
    emailVisible: coche(form, 'emailVisible'),
    intentionFaite: coche(form, 'intention'),
  };

  return {
    membre,
    email,
    ok: Boolean(prenom && nom && isEmail(email)),
    rgpd: coche(form, 'rgpd'),
  };
}

/** Bloc offre → champs Airtable « Offres 47 » (« Visible » et « Prestataire » sont posés par le serveur). */
export function lireOffre(form: FormData): { fields: Record<string, unknown>; titre: string } {
  const titre = str(form.get('titre'), MAX_TITRE);
  const fields: Record<string, unknown> = { Titre: titre };
  const setIf = (key: string, val: unknown) => {
    if (typeof val === 'string' && !val.trim()) return;
    if (Array.isArray(val) && !val.length) return;
    fields[key] = val;
  };
  setIf('Sous-titre', str(form.get('sousTitre'), MAX_SOUS_TITRE));
  setIf('Description', str(form.get('description'), MAX_DESCRIPTION));
  setIf("Postures de l'offre", multi(form, 'posturesOffre', POSTURES));
  setIf('Type de coaching', multi(form, 'typesCoaching', TYPES_COACHING));
  setIf('Famille de soin', multi(form, 'famillesSoin', FAMILLES_SOIN));
  setIf('Modalités', multi(form, 'modalites', MODALITES));
  setIf('Publics visés', multi(form, 'publics', PUBLICS));
  setIf("Format de l'intervention", multi(form, 'formats', FORMATS));
  const tarif = str(form.get('tarification'), 30);
  if ((TARIFICATIONS as readonly string[]).includes(tarif)) fields['Type de tarification'] = tarif;
  return { fields, titre };
}
