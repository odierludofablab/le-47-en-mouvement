/**
 * Modèle unifié d'une offre publiable + mapping depuis les DEUX tables Airtable :
 *   • « Offres 47 »           → offres natives saisies par les membres du 47
 *   • « Offres ADNV (synchro) » → offres ADNV synchronisées (lecture seule)
 *
 * Le site lit les deux, les fusionne dans ce modèle, puis ne sert au navigateur
 * qu'un JSON minimal — aucun champ interne (Statut, référent…) ne transite.
 */
import {
  familleByLabel,
  familleByKey,
  familleFromAdnv,
  reseauColor,
  type FamilleDef,
} from './theme';

// ── Champs bruts Airtable — table « Offres 47 » (natives) ─────────────
export interface Offre47Fields {
  Titre?: string;
  'Sous-titre'?: string;
  Prestataire?: string[] | string; // lien → Membres 47 (record ids) ou lookup nom
  'Prestataire (nom)'?: string; // champ lookup facultatif (nom lisible)
  Métier?: string;
  Réseau?: string;
  Famille?: string;
  Format?: string;
  Publics?: string[];
  'Prix fixe (€)'?: number;
  'Prix plancher (€)'?: number;
  'Prix plafond (€)'?: number;
  'Note tarifaire'?: string;
  Description?: string;
  Bénéfices?: string;
  Visuel?: string;
  'Page détail'?: string;
  Statut?: string;
}

// ── Champs bruts Airtable — table « Offres ADNV (synchro) » ────────────
// Miroir de la base Catalogue ADNV (appoHZO80JTvS9apL / tblBb7YDZsP58og1z).
export interface OffreAdnvFields {
  Titre?: string;
  'Sous-titre'?: string;
  Prestataire?: string;
  'Axe dominant'?: string;
  Marché?: string;
  Format?: string;
  'Publics cibles'?: string[];
  'Prix fixe (€)'?: number;
  'Prix plancher (€)'?: number;
  'Prix plafond (€)'?: number;
  'Note tarifaire'?: string;
  Introduction?: string;
  Bénéfices?: string;
  'Visuel Cloudinary'?: string;
  'Page détail HubSpot'?: string;
  Statut?: string;
}

export interface FamilleInfo {
  key: string;
  label: string;
  ico: string;
  color: string;
}

/** Offre telle que servie au client (JSON minimal). */
export interface Offre {
  id: string;
  source: 'native' | 'adnv';
  titre: string;
  sousTitre: string;
  famille: FamilleInfo | null;
  reseau: string;
  reseauColor: string;
  /** ligne « qui » de la carte : nom du prestataire et/ou métier */
  meta: string;
  format: string | null;
  publics: string[];
  prixLabel: string;
  /** prix numérique représentatif (fixe → plancher → plafond) ; null = sur devis */
  prixValeur: number | null;
  description: string;
  benefices: string;
  visuel: string | null;
  pageDetail: string | null;
}

// ── Helpers partagés ──────────────────────────────────────────────────

/**
 * Affichage tarifaire gracieux (§3) :
 * Prix fixe → sinon plancher–plafond → sinon « Sur devis ». Jamais vide.
 */
export function prixLabel(fixe?: number, plancher?: number, plafond?: number): string {
  const eur = (n: number) => `${n.toLocaleString('fr-FR')} €`;
  if (typeof fixe === 'number' && fixe > 0) return eur(fixe);
  if (typeof plancher === 'number' && typeof plafond === 'number' && plancher > 0 && plafond > 0) {
    return plancher === plafond ? eur(plancher) : `${eur(plancher)} – ${eur(plafond)}`;
  }
  if (typeof plancher === 'number' && plancher > 0) return `À partir de ${eur(plancher)}`;
  if (typeof plafond === 'number' && plafond > 0) return `Jusqu'à ${eur(plafond)}`;
  return 'Sur devis';
}

function prixValeur(fixe?: number, plancher?: number, plafond?: number): number | null {
  const num = (n?: number) => (typeof n === 'number' && n > 0 ? n : undefined);
  return num(fixe) ?? num(plancher) ?? num(plafond) ?? null;
}

/** Recadrage Cloudinary à la volée (charte : g_auto). Sécurisé sur URL Cloudinary. */
export function cloudinaryFill(url: string, w: number, h: number): string {
  if (!url.includes('res.cloudinary.com') || !url.includes('/image/upload/')) return url;
  return url.replace('/image/upload/', `/image/upload/c_fill,w_${w},h_${h},g_auto/`);
}

function famInfo(f?: FamilleDef): FamilleInfo | null {
  return f ? { key: f.key, label: f.label, ico: f.ico, color: f.color } : null;
}

/** Lecture souple du prestataire (nom lisible) — lookup, string, ou rien. */
function prestataireNom(f: Offre47Fields): string {
  if (typeof f['Prestataire (nom)'] === 'string') return f['Prestataire (nom)'].trim();
  const p = f.Prestataire;
  if (typeof p === 'string') return p.trim();
  // Lien Airtable = tableau de record ids : non lisible → on n'affiche rien.
  return '';
}

// ── Mapping : offre 47 native ─────────────────────────────────────────
export function mapOffre47(id: string, f: Offre47Fields): Offre {
  const fam = familleByLabel(f.Famille);
  const reseau = (f.Réseau ?? 'Indépendant·e du 47').trim() || 'Indépendant·e du 47';
  const nom = prestataireNom(f);
  const metier = (f.Métier ?? '').trim();
  const meta = [nom, metier].filter(Boolean).join(' · ') || reseau;

  return {
    id,
    source: 'native',
    titre: (f.Titre ?? '').trim() || 'Offre du 47',
    sousTitre: (f['Sous-titre'] ?? '').trim(),
    famille: famInfo(fam),
    reseau,
    reseauColor: reseauColor(reseau),
    meta,
    format: (f.Format ?? '').trim() || null,
    publics: Array.isArray(f.Publics) ? f.Publics : [],
    prixLabel: prixLabel(f['Prix fixe (€)'], f['Prix plancher (€)'], f['Prix plafond (€)']),
    prixValeur: prixValeur(f['Prix fixe (€)'], f['Prix plancher (€)'], f['Prix plafond (€)']),
    description: (f.Description ?? '').trim(),
    benefices: (f.Bénéfices ?? '').trim(),
    visuel: (f.Visuel ?? '').trim() || null,
    pageDetail: (f['Page détail'] ?? '').trim() || null,
  };
}

// ── Mapping : offre ADNV synchronisée → modèle unifié ─────────────────
export function mapOffreAdnv(id: string, f: OffreAdnvFields): Offre {
  const famKey = familleFromAdnv(f.Format, f.Marché);
  const fam = familleByKey(famKey);
  const nom = (f.Prestataire ?? '').trim();
  const meta = [nom, 'ADNV'].filter(Boolean).join(' · ');

  return {
    id,
    source: 'adnv',
    titre: (f.Titre ?? '').trim() || 'Offre ADNV',
    sousTitre: (f['Sous-titre'] ?? '').trim(),
    famille: famInfo(fam),
    reseau: 'ADNV',
    reseauColor: reseauColor('ADNV'),
    meta: meta || 'ADNV',
    format: (f.Format ?? '').trim() || null,
    publics: Array.isArray(f['Publics cibles']) ? f['Publics cibles'] : [],
    prixLabel: prixLabel(f['Prix fixe (€)'], f['Prix plancher (€)'], f['Prix plafond (€)']),
    prixValeur: prixValeur(f['Prix fixe (€)'], f['Prix plancher (€)'], f['Prix plafond (€)']),
    description: (f.Introduction ?? '').trim(),
    benefices: (f.Bénéfices ?? '').trim(),
    visuel: (f['Visuel Cloudinary'] ?? '').trim() || null,
    pageDetail: (f['Page détail HubSpot'] ?? '').trim() || null,
  };
}
