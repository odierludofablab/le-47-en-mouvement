/**
 * Modèle d'une fiche (un ami du 47) + lecture depuis la table « Amis du 47 ».
 * Deux formes :
 *  - `Ami` : ce qui peut sortir (pages, flux JSON). L'e-mail n'y figure que si
 *    « Email visible » est coché ; la clé de modification n'y figure jamais.
 *  - `AmiPrive` : la fiche complète, réservée au serveur (formulaire pré-rempli).
 */
import type { Rec } from './airtable';
import { personAccent, categorieCourte, reseauCourt, reseauActuel, COMPETENCES, type Accent } from './theme';

export interface CompetenceAffichee {
  categorie: string;
  categorieCourte: string;
  sous: string[];
}

export interface Ami {
  id: string;
  prenom: string;
  nom: string;
  nomComplet: string;
  /** adresse de la page : /amis/<slug> */
  slug: string;
  metier: string;
  /** null si la personne n'a pas choisi de l'afficher */
  email: string | null;
  reseaux: string[];
  reseauxCourts: string[];
  causes: string[];
  postures: string[];
  competences: CompetenceAffichee[];
  categories: string[];
  pratiques: string[];
  raison: string;
  ingredients: string[];
  references: string;
  langues: string[];
  lieux: string[];
  /** portes d'entrée choisies par la personne, parmi celles qui sont affichées */
  portes: { slug: string; nom: string }[];
  /** vrai si un portrait est joint (servi par /api/photo/<id>) */
  aPhoto: boolean;
  /** change quand la photo change : sert à renouveler le cache du navigateur */
  photoV: string;
  /** date de dernière mise à jour de la fiche (AAAA-MM-JJ), si connue */
  maj: string | null;
  nbOffres: number;
  accent: Accent;
}

export interface AmiPrive extends Ami {
  /** Clé de modification : ne quitte jamais le serveur. */
  cle: string;
  cleDemandeeLe: string;
  /** ids des portes d'entrée (table Canaux) choisies par la personne */
  portesIds: string[];
  visible: boolean;
  emailPrive: string;
  emailVisible: boolean;
  intentionFaite: boolean;
  offresIds: string[];
  creeLe: string;
}

export const arr = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
export const s = (v: unknown): string => (typeof v === 'string' ? v.trim() : '');

/** « Élodie D'Août » → « elodie-d-aout » */
export function slugifier(v: string): string {
  return v
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function lireAmi(rec: Rec): AmiPrive {
  const f = rec.fields;
  const prenom = s(f['Prénom']);
  const nom = s(f['Nom']);
  const nomComplet = [prenom, nom].filter(Boolean).join(' ') || 'Ami du 47';
  const emailPrive = s(f['Email']);
  const emailVisible = f['Email visible'] === true;
  const categoriesCochees = arr(f['Compétences — catégories']);

  const competences: CompetenceAffichee[] = [];
  for (const c of COMPETENCES) {
    const sous = arr(f[c.champ]);
    if (categoriesCochees.includes(c.categorie) || sous.length) {
      competences.push({ categorie: c.categorie, categorieCourte: categorieCourte(c.categorie), sous });
    }
  }

  const ingredients = s(f['Mes ingrédients'])
    .split('\n')
    .map((l) => l.replace(/^[-•·*]\s*/, '').trim())
    .filter(Boolean);
  const reseaux = [...new Set(arr(f['Réseaux']).map(reseauActuel))];
  const photos = f['Photo'];

  return {
    id: rec.id,
    prenom,
    nom,
    nomComplet,
    slug: slugifier(nomComplet) || rec.id.toLowerCase(),
    metier: s(f['Métier']),
    email: emailVisible && emailPrive ? emailPrive : null,
    reseaux,
    reseauxCourts: reseaux.map(reseauCourt),
    causes: arr(f['Causes']),
    postures: arr(f['Postures']),
    competences,
    categories: competences.map((c) => c.categorie),
    pratiques: arr(f['Pratiques & outils']),
    raison: s(f["Ma raison d'être"]),
    ingredients,
    references: s(f['Références phares']),
    langues: arr(f['Langues']),
    lieux: arr(f["Où j'interviens"]),
    portes: [],
    aPhoto: Array.isArray(photos) && photos.length > 0,
    photoV: Array.isArray(photos) && photos.length > 0 ? s((photos[0] as { id?: unknown }).id).slice(-6) : '',
    maj: s(f['Dernière mise à jour']).slice(0, 10) || null,
    nbOffres: 0,
    accent: personAccent(emailPrive || nomComplet),
    cle: s(f['Clé de modification']),
    cleDemandeeLe: s(f['Clé demandée le']),
    portesIds: arr(f["Portes d'entrée"]),
    visible: f['Fiche visible sur le site'] === true,
    emailPrive,
    emailVisible,
    intentionFaite: f["Partage d'intention fait"] === true,
    offresIds: arr(f['Offres']),
    creeLe: rec.createdTime ?? '',
  };
}

/** Ne garde que ce qui peut sortir : liste blanche explicite. */
export function versPublic(a: AmiPrive): Ami {
  return {
    id: a.id, prenom: a.prenom, nom: a.nom, nomComplet: a.nomComplet, slug: a.slug,
    metier: a.metier, email: a.email, reseaux: a.reseaux, reseauxCourts: a.reseauxCourts,
    causes: a.causes, postures: a.postures, competences: a.competences, categories: a.categories,
    pratiques: a.pratiques, raison: a.raison, ingredients: a.ingredients, references: a.references,
    langues: a.langues, lieux: a.lieux, portes: a.portes, aPhoto: a.aPhoto, photoV: a.photoV, maj: a.maj,
    nbOffres: a.nbOffres, accent: a.accent,
  };
}

/** Slugs uniques et stables : la fiche la plus ancienne garde le slug nu, les suivantes prennent -2, -3… */
export function poserSlugs(amis: AmiPrive[]): void {
  const vus = new Map<string, number>();
  for (const a of [...amis].sort((x, y) => x.creeLe.localeCompare(y.creeLe) || x.id.localeCompare(y.id))) {
    const n = (vus.get(a.slug) ?? 0) + 1;
    vus.set(a.slug, n);
    if (n > 1) a.slug = `${a.slug}-${n}`;
  }
}
