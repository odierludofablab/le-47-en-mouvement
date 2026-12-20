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
  /** id de la fiche liée, seulement si cette fiche est visible */
  membreId: string | null;
  /** prénom et nom de la personne qui porte l'offre */
  prestataire: string;
  prenom: string;
  accent: Accent;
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
    membreId: ami?.visible ? ami.id : null,
    prestataire: ami?.nomComplet ?? '',
    prenom: ami?.prenom ?? '',
    accent: ami?.accent ?? personAccent(rec.id),
  };
}
