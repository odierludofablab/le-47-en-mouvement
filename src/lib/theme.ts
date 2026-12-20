/**
 * Référentiel du Vivier : listes de choix du cahier des charges (Corinne et Valérie,
 * nov. 2026) et liens de gouvernance.
 *
 * ⚠️ Les libellés doivent correspondre EXACTEMENT aux choix des champs Airtable
 * de la base du Vivier (appjrK77qMEmaqHZm). Les noms de champs
 * contenant un tiret cadratin (« Compétences — catégories », « RGPD — date »…)
 * sont des clés de jointure : ne jamais les renommer.
 */

// ── Identité du site ──────────────────────────────────────────────────
export const SITE_NOM = 'Le Vivier du 47';
export const SITE_BASELINE = 'les offres et services des amis du 47';
export const LIEU = '47 bd de Sébastopol, Paris 1ᵉʳ';
export const OPENCOLLECTIVE = 'https://opencollective.com/le-47';

// ── Gouvernance : partage d'intention (Slack) ─────────────────────────
export const SLACK_CANAL_NOM = '#47-gt-catalogue-des-offres';
export const SLACK_CANAL_URL = 'https://ecoworkinggroupe.slack.com/archives/C05D71PE5A4';
export const SLACK_INVITE_URL =
  'https://join.slack.com/t/ecoworkinggroupe/shared_invite/zt-4jee4ebn4-fgpoWkTX_AX4CRSlAMWmGA';

// ── Bloc Identité ─────────────────────────────────────────────────────
export const RESEAUX = [
  'Freelances',
  'Amis du 47 (ADNV, i-WE, IROCO…)',
  'Réseaux des anciens : Ecole & Entreprises (CAC 40, CGE, IFS, etc.)',
  'Incubateurs & Accélérateurs (Agoranov, Makesense, Paris & Co, Station F, etc.)',
  'Associations & ESS (Fresque du climat, 2030 Glorieuses, Ticket For Change, etc.)',
  'Groupes de place & associations professionnelles (ICF, Mouvement Impact France, SCRUM, etc.)',
  'Territoires & Service Public (AATF, 2ACT, ACTAS, ANCTS, AITF, AMF, CNFPT, etc.)',
  'Autres',
] as const;

/** Libellé court des réseaux (affichage chips et filtres). */
export const RESEAU_COURT: Record<string, string> = {
  'Freelances': 'Freelances',
  'Amis du 47 (ADNV, i-WE, IROCO…)': 'Amis du 47',
  'Réseaux des anciens : Ecole & Entreprises (CAC 40, CGE, IFS, etc.)': 'Réseaux des anciens',
  'Incubateurs & Accélérateurs (Agoranov, Makesense, Paris & Co, Station F, etc.)': 'Incubateurs & Accélérateurs',
  'Associations & ESS (Fresque du climat, 2030 Glorieuses, Ticket For Change, etc.)': 'Associations & ESS',
  'Groupes de place & associations professionnelles (ICF, Mouvement Impact France, SCRUM, etc.)': 'Groupes de place & assos pro',
  'Territoires & Service Public (AATF, 2ACT, ACTAS, ANCTS, AITF, AMF, CNFPT, etc.)': 'Territoires & Service Public',
  'Autres': 'Autres',
};
/** Ancien libellé du choix (avant la v4), reconnu à la lecture tant qu'il traîne en base. */
const RESEAU_ANCIEN: Record<string, string> = {
  'Collectifs 47 (ADNV, i-WE, IROCO…)': 'Amis du 47 (ADNV, i-WE, IROCO…)',
};
export function reseauActuel(r: string): string {
  return RESEAU_ANCIEN[r] ?? r;
}
export function reseauCourt(r: string): string {
  return RESEAU_COURT[r] ?? r;
}

export const CAUSES = [
  'Altérité', 'Arts & Culture', 'Démocratie / paix', 'Diversité / Inclusion', 'Durabilité',
  'Ecologie', 'Education', 'Gouvernance Opale', 'Résilience', 'Soin / Care', 'Spiritualité',
  'Transformation des Organisations', 'Futur du travail', 'Justice sociale', 'Entraide et Solidarité',
] as const;

export const POSTURES = [
  "Animation d'ateliers", "Coaching & Co-dev'", 'Conférence', 'Conseil', 'Ecoute',
  'Enseignement', 'Facilitation & Intelligence collective', 'Facilitation graphique',
  'Formation', 'Interim management', 'Médiation', 'Performance', 'Pratique', 'Thérapie',
] as const;

// ── Bloc Compétences ──────────────────────────────────────────────────
/** Catégorie → { nom exact du champ Airtable des sous-catégories ; options }. */
export const COMPETENCES: { categorie: string; champ: string; sous: string[] }[] = [
  {
    categorie: 'Artistique',
    champ: 'Sous-catégories — Artistique',
    sous: ['Architecture', 'BD (9ème art)', 'Cinéma / TV / Radio', 'Danse / Pratiques corporelles',
      'Dessin & Peinture', 'Écriture / Littérature', 'Musique', 'Photographie', 'Sculpture',
      'Théâtre / Improvisation / Performance'],
  },
  {
    categorie: 'Corporate / Vie des organisations',
    champ: 'Sous-catégories — Corporate',
    sous: ['Achats & Logistique', 'Commerce (B.Dev)', 'Stratégie & Gouvernance (DG)',
      "Comptabilité / Contrôle de Gestion / Finance d'entreprise (FI)", 'Entreprenariat',
      'Juridique & Conformité (DROIT)', 'Marketing & Communication (MAR-COM)',
      'Ressources Humaines (RH)', 'QVT / RSE / ESG', "Systèmes d'Information (SI/IT)"],
  },
  {
    categorie: 'Accompagnement / Vie des êtres humains',
    champ: 'Sous-catégories — Accompagnement',
    sous: ['Accompagnement professionnel & Insertion (employabilité)',
      'Accompagnement du cheminement (Philosophique / Religieux / Spirituel)',
      'Assistance Médicale & Paramédicale', 'Cuisine & Nutrition', 'Santé Mentale & Intériorité',
      'Pratiques Physiques et Sportives', 'Sensibilisation aux enjeux écologiques et sociaux'],
  },
  {
    categorie: 'Linguistique',
    champ: 'Sous-catégories — Linguistique',
    sous: ['Enseignement / Formation en Anglais', 'Capacité à travailler en Anglais',
      'Interprétariat / Traduction en Anglais', 'Enseignement / Formation en Vietnamien',
      'Capacité à travailler en Vietnamien', 'Interprétariat / Traduction en Vietnamien',
      'Capacité à travailler en Langue des Signes'],
  },
  {
    categorie: "Technologies de l'Audiovisuel, de l'Information et de la Communication",
    champ: 'Sous-catégories — Technologies AIC',
    sous: ['Applications de communication et de collaboration',
      'Infrastructures de réseau / Télécommunications', 'Logiciels (Software) & Architecture de données',
      'Matériel (Hardware) & Terminaux', 'Intelligence artificielle',
      'Techniques de captation & Montage vidéo', 'Services Web & Plateformes numériques'],
  },
  {
    categorie: 'Inter- & Intra-personnelles',
    champ: 'Sous-catégories — Inter & Intra',
    sous: ['Animation de communautés', 'Quête de sens', 'Discernement & Pensée Critique', 'Leadership',
      'Communication', 'Coopération', 'Gestion de programmes de transformation & Gestion de projet',
      'Gestion du changement', 'Management', 'Résolution de problèmes complexes', 'Prise de décision',
      'Négociation', 'Gestion des émotions et du stress', 'Prise de parole en public', "Rapport à l'argent"],
  },
];
export const CATEGORIES = COMPETENCES.map((c) => c.categorie);

/** Libellé court des catégories (chips, filtres de la matrice des compétences). */
export const CATEGORIE_COURTE: Record<string, string> = {
  'Artistique': 'Artistique',
  'Corporate / Vie des organisations': 'Corporate',
  'Accompagnement / Vie des êtres humains': 'Accompagnement',
  'Linguistique': 'Linguistique',
  "Technologies de l'Audiovisuel, de l'Information et de la Communication": 'Technologies AIC',
  'Inter- & Intra-personnelles': 'Inter & Intra',
};
export function categorieCourte(c: string): string {
  return CATEGORIE_COURTE[c] ?? c;
}

export const PRATIQUES = [
  'États de conscience modifiés (Chamanisme, EMDR, Hypnose, Méditation, Sonothérapie…)',
  "Grilles de lecture de la personnalité et des systèmes d'organisation (DISC, Ennéagramme, Human design, MBTI, Process-Com, Représentations systémiques & Constellations, Spirale dynamique, grille F.Laloux…)",
  'Réglementations & Ethique (CSRD, Déontologie, Éthique, AI Act, RGPD…)',
  'Pratiques éducatives (fresques, ateliers, LMS…)',
  'Pratiques musicales (Buff, Circle song, Improvisation, sonification…)',
  'Pratiques corporelles (Art-thérapie, Pratiques de centrage, Qi-Gong, TRE…)',
  'Pratiques narratives (dystopies, nouveaux récits, utopies…)',
] as const;

// ── Bloc Offre : champs conditionnels par posture ─────────────────────
export const TYPES_COACHING = [
  'ACC', 'PCC', 'MCC', 'Soul coaching', 'Life coaching', 'Business coaching',
  'Team coaching', 'Autres types de coaching',
] as const;
export const FAMILLES_SOIN = [
  'Art-thérapies', 'Ayurveda', 'Chiropraxie', 'Énergétique traditionnelle chinoise',
  'Fasciathérapie', 'Hypnose', 'Kinésiologie', 'Massages et/ou shiatsu', 'Naturopathie',
  'Pratiques énergétiques', 'Psychologie (clinique) & thérapies brèves', 'Réflexologie',
  'Sophrologie', 'Thérapies psychocorporelles', 'Autres accompagnements bien-être',
] as const;
export const MODALITES = ['E-learning & micro-learning', 'Immersive learning (RV/RA)'] as const;

/** Postures qui déclenchent chaque champ conditionnel (CDC, titre n°3). */
export const POSTURES_COACHING = ["Coaching & Co-dev'"];
export const POSTURES_SOIN = ['Ecoute', 'Pratique', 'Thérapie'];
export const POSTURES_MODALITES = ["Animation d'ateliers", 'Enseignement', 'Formation', 'Conférence'];

export const PUBLICS = [
  'Associations', 'Enfants (moins de 15 ans)', 'Entreprises', 'Étudiants', 'Institutionnels',
  'Jeunes (15-25 ans)', 'Particuliers', 'Personnes en situation de handicap',
] as const;

export const FORMATS = ['Présentiel', 'Distanciel', 'Hybride / phygital'] as const;

export const TARIFICATIONS = ['Fixe', 'Flexible', 'Libre', 'En conscience', 'Réglementé'] as const;

// ── Langues et lieux ──────────────────────────────────────────────────
export const LANGUES = ['Français', 'Anglais', 'Vietnamien', 'Indonésien', 'Autre'] as const;
// « Singapour » : choix ajouté en v5 (lot 8), à créer à l'identique dans Airtable (champ « Où j'interviens »).
export const LIEUX = ['Paris et Île-de-France', 'France', 'Vietnam', 'Indonésie', 'Singapour', 'À distance', 'Autre'] as const;
export const LANGUES_OFFRE = ['Français', 'Anglais', 'Vietnamien', 'Indonésien'] as const;
/** Code de langue des pages ↔ libellé écrit dans Airtable. */
/** Langues proposées aux relecteurs (champ « Langues relues » de la table Relecteurs). */
export const LANGUES_RELUES = ['Anglais', 'Vietnamien', 'Indonésien', 'Français'] as const;
export const LANGUE_PAR_CODE: Record<string, string> = { fr: 'Français', en: 'Anglais', vi: 'Vietnamien', id: 'Indonésien' };
export const CODE_PAR_LANGUE: Record<string, string> = Object.fromEntries(
  Object.entries(LANGUE_PAR_CODE).map(([code, libelle]) => [libelle, code]),
);

// ── Limites de caractères (CDC) : appliquées par le formulaire web ────
export const MAX_TITRE = 250;
export const MAX_SOUS_TITRE = 300;
export const MAX_DESCRIPTION = 3000;
export const MAX_RAISON = 200;
export const MAX_INGREDIENTS = 600;
export const MAX_REFERENCES = 300;
export const MAX_STRUCTURE = 120;

// ── Couleur d'accent par personne (déterministe, pas de logo ni photo) ─
function hashCode(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

export interface Accent {
  /** couleur pleine, assez sombre pour porter du texte blanc (AA) */
  fg: string;
  /** teinte très claire pour fonds et chips */
  bg: string;
}

/**
 * Palette fermée de six teintes accordées (v5). Chaque teinte porte du texte blanc
 * (contraste ≥ 4,6:1) et se lit sur son propre fond clair (≥ 4,6:1). Les luminosités du
 * brief ont été assombries là où le contraste manquait : terre cuite 45 → 43 %, sauge et
 * cuivre → 38 %.
 */
export const ACCENTS: { nom: string; h: number; s: number; l: number }[] = [
  { nom: 'terre cuite', h: 16, s: 55, l: 43 },
  { nom: 'sauge', h: 130, s: 25, l: 38 },
  { nom: 'canard', h: 182, s: 60, l: 30 },
  { nom: 'prune', h: 312, s: 40, l: 35 },
  { nom: 'cuivre', h: 28, s: 60, l: 38 },
  { nom: 'cobalt', h: 206, s: 72, l: 38 },
];

/** Accent déterministe depuis l'e-mail (repli : nom) : une des six teintes, toujours la même pour la même personne. */
export function personAccent(seed: string): Accent {
  const a = ACCENTS[hashCode(seed.trim().toLowerCase() || 'vivier') % ACCENTS.length];
  return {
    fg: `hsl(${a.h}, ${a.s}%, ${a.l}%)`,
    bg: `hsl(${a.h}, ${a.s}%, 95%)`,
  };
}

// ── Carte des amis (lot 8) ────────────────────────────────────────────
export interface Ville { nom: string; lat: number; lon: number }
export const VILLES = {
  paris: { nom: 'Paris', lat: 48.86, lon: 2.35 },
  lyon: { nom: 'Lyon', lat: 45.76, lon: 4.84 },
  hanoi: { nom: 'Hanoï', lat: 21.03, lon: 105.85 },
  hcm: { nom: 'Hô Chi Minh-Ville', lat: 10.78, lon: 106.7 },
  singapour: { nom: 'Singapour', lat: 1.35, lon: 103.82 },
  jakarta: { nom: 'Jakarta', lat: -6.21, lon: 106.85 },
} satisfies Record<string, Ville>;
export type CleVille = keyof typeof VILLES;

/**
 * Libellé Airtable de « Où j'interviens » → villes où placer la personne.
 * Plusieurs villes : la personne est placée sur l'une d'elles (voir src/lib/carte.ts).
 * Un lieu absent de la table (« À distance », « Autre ») ne met aucun point sur la carte.
 */
export const LIEUX_COORD: Partial<Record<(typeof LIEUX)[number], CleVille[]>> = {
  'Paris et Île-de-France': ['paris'],
  'France': ['paris', 'lyon'],
  'Vietnam': ['hanoi', 'hcm'],
  'Indonésie': ['jakarta'],
  'Singapour': ['singapour'],
};
