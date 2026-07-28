/**
 * Référentiel charte & taxonomie — Le 47 en Mouvement.
 * Source de vérité : le prototype `le-47-en-mouvement/index.html` (taxonomie,
 * couleurs, libellés) + Charte V2.3 « L'Équilibre Organique » (tokens de base).
 *
 * ⚠️ Les libellés de Famille et de Réseau doivent correspondre EXACTEMENT aux
 * choix des menus déroulants (singleSelect) de la base Airtable « Le 47 » pour
 * que le mapping lecture/écriture tienne. cf. §1 (schéma) & §5 (contrats).
 */

// ── Familles de métier (7) ────────────────────────────────────────────
// Clés stables (URL/filtre) + libellé exact Airtable + pastille couleur.
export type FamilleKey =
  | 'formation'
  | 'conseil'
  | 'creation'
  | 'art'
  | 'tech'
  | 'soin'
  | 'event';

export interface FamilleDef {
  key: FamilleKey;
  /** libellé EXACT du choix Airtable (champ « Famille ») */
  label: string;
  ico: string;
  /** couleur de repérage (pastille badge + dégradé de secours) */
  color: string;
  desc: string;
}

export const FAMILLES: FamilleDef[] = [
  { key: 'formation', label: 'Formation & Facilitation', ico: '✦', color: '#127475', desc: 'Ateliers, formations, intelligence collective' },
  { key: 'conseil',   label: 'Conseil & Stratégie',      ico: '◇', color: '#1b6ca8', desc: 'Accompagnement, diagnostic, transformation' },
  { key: 'creation',  label: 'Création & Contenu',       ico: '✎', color: '#6b2d5c', desc: 'Vidéo, photo, écriture, design' },
  { key: 'art',       label: 'Art & Musique',            ico: '♪', color: '#b87333', desc: 'Spectacle, musique, expériences sensibles' },
  { key: 'tech',      label: 'Tech & Web',               ico: '⌘', color: '#3d7a4f', desc: 'Sites, outils, produits numériques' },
  { key: 'soin',      label: 'Bien-être & Soin',         ico: '🌿', color: '#84a98c', desc: 'Coaching, énergie du collectif' },
  { key: 'event',     label: 'Événementiel',             ico: '◎', color: '#c9500f', desc: 'Organisation, animation, temps forts' },
];

const FAMILLE_BY_KEY = new Map(FAMILLES.map((f) => [f.key, f]));
const FAMILLE_BY_LABEL = new Map(FAMILLES.map((f) => [f.label, f]));

export function familleByKey(key?: string | null): FamilleDef | undefined {
  if (!key) return undefined;
  return FAMILLE_BY_KEY.get(key.trim() as FamilleKey);
}

export function familleByLabel(label?: string | null): FamilleDef | undefined {
  if (!label) return undefined;
  return FAMILLE_BY_LABEL.get(label.trim());
}

// ── Réseaux / collectifs ──────────────────────────────────────────────
// Le champ Airtable « Réseau » (singleSelect) accepte l'ensemble ci-dessous ;
// les filtres du catalogue n'exposent que les réseaux réellement présents.
export const RESEAUX_AIRTABLE = [
  'ADNV',
  'Ludofablab',
  'Iroco',
  'Officience',
  'Indépendant·e du 47',
  'Autre collectif',
] as const;
export type Reseau = (typeof RESEAUX_AIRTABLE)[number];

/** Réseaux proposés comme filtres dans le catalogue (ordre d'affichage). */
export const RESEAUX_FILTRES = ['ADNV', 'Ludofablab', 'Iroco', 'Indépendant·e du 47'] as const;

/** Couleur de badge par réseau (repli bleu-nuit si inconnu). */
export const RESEAU_COLOR: Record<string, string> = {
  ADNV: '#1b6ca8',
  Ludofablab: '#c9500f',
  Iroco: '#3d7a4f',
  Officience: '#253543',
  'Indépendant·e du 47': '#5f6b78',
  'Autre collectif': '#5f6b78',
};

export function reseauColor(reseau?: string | null): string {
  if (!reseau) return '#253543';
  return RESEAU_COLOR[reseau.trim()] ?? '#253543';
}

// ── Publics ───────────────────────────────────────────────────────────
export const PUBLICS = [
  'Entreprises',
  'Équipes',
  'Associations',
  'Collectivités',
  'Particuliers',
  'Membres du 47',
] as const;
export type Public = (typeof PUBLICS)[number];

// ── Statuts d'offre ───────────────────────────────────────────────────
/** Statuts publiables — filtre de publication côté serveur (§2 règle 2). */
export const STATUTS_PUBLIABLES = ['⏸ En prod', '✅ Validée'];
/** Statut posé à tout dépôt d'offre (jamais choisi par le déposant, §2 règle 3). */
export const STATUT_BROUILLON = '📋 Brouillon';

// ── Statut de validation d'un membre (Membres 47) ─────────────────────
export const STATUT_MEMBRE_DEFAUT = 'À accueillir';

// ── Liens de contact / CTA (§3) ───────────────────────────────────────
export const CALENDLY = 'https://calendly.com/odierludo/visio-call';
export const LIEU = '47 bd de Sébastopol, Paris 1ᵉʳ';
export const OPENCOLLECTIVE = 'https://opencollective.com/le-47';

/**
 * Déduction de Famille pour une offre ADNV synchronisée, à partir de son
 * Format / Marché ADNV (§1 : « Formation/Atelier/Teambuilding → familles
 * correspondantes ; par défaut Formation & Facilitation »).
 */
export function familleFromAdnv(format?: string | null, marche?: string | null): FamilleKey {
  const hay = `${format ?? ''} ${marche ?? ''}`.toLowerCase();
  if (/spectacle|événement|evenement|séminaire|seminaire|temps fort/.test(hay)) return 'event';
  if (/accompagn|coaching|individuel/.test(hay)) return 'soin';
  if (/conseil|diagnostic|stratég|strateg|transformation/.test(hay)) return 'conseil';
  // Formation, Atelier, Teambuilding, Talk/Webinar, Parcours… → Formation & Facilitation
  return 'formation';
}
