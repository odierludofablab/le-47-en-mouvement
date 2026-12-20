/**
 * Modèle d'une offre du Vivier + lecture depuis la table « Offres 47 ».
 * Une seule règle de visibilité : la case « Visible ». Pas de montant en euros :
 * seul le type de tarification est affiché, le reste se discute avec la personne.
 */
import type { Rec } from './airtable';
import { arr, s, type AmiPrive } from './amis';
import { personAccent, type Accent } from './theme';

/** Offre telle que servie (pages et flux JSON). */
export interface Offre {
  id: string;
  titre: string;
  sousTitre: string;
  description: string;
  postures: string[];
  typesCoaching: string[];
  famillesSoin: string[];
  modalites: string[];
  publics: string[];
  formats: string[];
  tarification: string | null;
  /** langue dans laquelle l'offre est écrite (libellé Airtable : « Français »…) */
  langue: string | null;
  /** structure qui porte l'offre, si ce n'est pas la personne en son nom */
  structure: string;
  /** adresse d'une image, facultative */
  visuel: string | null;
  /** id et slug de la fiche liée, seulement si cette fiche est visible */
  amiId: string | null;
  amiSlug: string | null;
  /** slugs des portes d'entrée de la personne (filtre ?porte= du flux) */
  portes: string[];
  /** lieux d'intervention de la personne (filtre « Où ») */
  lieux: string[];
  /** prénom et nom de la personne qui porte l'offre */
  prestataire: string;
  prenom: string;
  accent: Accent;
}

/** N'accepte qu'une adresse https : rien d'autre n'est rendu dans une balise image. */
export function urlImage(v: string): string | null {
  if (!v || v.length > 500) return null;
  try {
    const u = new URL(v);
    return u.protocol === 'https:' ? u.href : null;
  } catch {
    return null;
  }
}

/** L'offre vue par la personne qui la porte : avec son état d'affichage. */
export interface OffrePrivee extends Offre {
  visible: boolean;
}

export function prestataireId(rec: Rec): string | null {
  const p = rec.fields['Prestataire'];
  return Array.isArray(p) && typeof p[0] === 'string' ? p[0] : null;
}

/** `ami` : la fiche liée par « Prestataire », visible ou non (le nom s'affiche dans les deux cas). */
export function lireOffre(rec: Rec, ami: AmiPrive | undefined): Offre {
  const f = rec.fields;
  return {
    id: rec.id,
    titre: s(f['Titre']) || 'Offre sans titre',
    sousTitre: s(f['Sous-titre']),
    description: s(f['Description']),
    postures: arr(f["Postures de l'offre"]),
    typesCoaching: arr(f['Type de coaching']),
    famillesSoin: arr(f['Famille de soin']),
    modalites: arr(f['Modalités']),
    publics: arr(f['Publics visés']),
    formats: arr(f["Format de l'intervention"]),
    tarification: s(f['Type de tarification']) || null,
    langue: s(f["Langue de l'offre"]) || null,
    structure: s(f["Structure qui porte l'offre"]),
    visuel: urlImage(s(f['Visuel'])),
    amiId: ami?.visible ? ami.id : null,
    amiSlug: ami?.visible ? ami.slug : null,
    portes: ami?.portes.map((p) => p.slug) ?? [],
    lieux: ami?.lieux ?? [],
    prestataire: ami?.nomComplet ?? '',
    prenom: ami?.prenom ?? '',
    accent: ami?.accent ?? personAccent(rec.id),
  };
}
