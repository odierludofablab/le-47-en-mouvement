/**
 * Modèle d'une offre du Vivier + mapping depuis la table « Offres 47 »
 * (base « Le 47 : Offres & Membres », seule source du catalogue : les canaux,
 * ADNV compris, construisent leur sélection par-dessus, pas l'inverse).
 *
 * Le site ne sert au navigateur qu'un JSON minimal : aucun champ interne
 * (Statut, visa…) ne transite. Pas de montant en euros sur le catalogue :
 * seul le « Type de tarification » est affiché (CDC).
 */
import { personAccent, type Accent } from './theme';

// ── Champs bruts Airtable : table « Offres 47 » ───────────────────────
// Les noms avec tiret cadratin ou accents sont des clés Airtable : ne pas renommer.
export interface Offre47Fields {
  Titre?: string;
  'Sous-titre'?: string;
  Description?: string;
  "Postures de l'offre"?: string[];
  'Type de coaching'?: string[];
  'Famille de soin'?: string[];
  'Modalités'?: string[];
  'Publics visés'?: string[];
  "Format de l'intervention"?: string[];
  'Type de tarification'?: string;
  Prestataire?: string[] | string;
  'Prestataire (nom)'?: string | string[];
  Statut?: string;
  // Champs hérités de la v1 (affichés en repli tant que les offres ne sont pas migrées)
  Famille?: string;
  Format?: string;
  Publics?: string[];
  'Note tarifaire'?: string;
}

/** Offre telle que servie au client (JSON minimal). */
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
  /** id du membre lié (pour croiser avec /api/membres) */
  membreId: string | null;
  prestataire: string;
  accent: Accent;
}

const arr = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []);
const s = (v: unknown): string => (typeof v === 'string' ? v.trim() : '');

function prestataireNom(f: Offre47Fields): string {
  const lk = f['Prestataire (nom)'];
  if (typeof lk === 'string') return lk.trim();
  if (Array.isArray(lk) && typeof lk[0] === 'string') return lk[0].trim();
  if (typeof f.Prestataire === 'string') return f.Prestataire.trim();
  return '';
}

export function mapOffre47(id: string, f: Offre47Fields): Offre {
  const nom = prestataireNom(f);
  const membreId = Array.isArray(f.Prestataire) && typeof f.Prestataire[0] === 'string'
    ? f.Prestataire[0]
    : null;
  // Repli v1 → v2 : publics et format hérités si les nouveaux champs sont vides.
  const publics = arr(f['Publics visés']).length ? arr(f['Publics visés']) : arr(f.Publics);
  const formats = arr(f["Format de l'intervention"]).length
    ? arr(f["Format de l'intervention"])
    : (s(f.Format) ? [s(f.Format)] : []);

  return {
    id,
    titre: s(f.Titre) || 'Proposition sans titre',
    sousTitre: s(f['Sous-titre']),
    description: s(f.Description),
    postures: arr(f["Postures de l'offre"]),
    typesCoaching: arr(f['Type de coaching']),
    famillesSoin: arr(f['Famille de soin']),
    modalites: arr(f['Modalités']),
    publics,
    formats,
    tarification: s(f['Type de tarification']) || null,
    membreId,
    prestataire: nom,
    accent: personAccent(nom || id),
  };
}
