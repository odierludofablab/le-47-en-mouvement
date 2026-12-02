/**
 * Modèle d'un membre du Vivier + mapping depuis « Membres 47 ».
 * Seules les fiches avec « Fiche visible sur le site » coché sont servies ;
 * l'email ne sort que si « Email visible » est coché (opt-in, RGPD).
 */
import { personAccent, categorieCourte, reseauCourt, type Accent } from './theme';

export interface Membre47Fields {
  'Prénom'?: string;
  Nom?: string;
  Email?: string;
  'Métier'?: string;
  'Réseaux'?: string[];
  'Réseau'?: string[]; // champ hérité v1
  Causes?: string[];
  Postures?: string[];
  'Compétences — catégories'?: string[];
  'Sous-catégories — Artistique'?: string[];
  'Sous-catégories — Corporate'?: string[];
  'Sous-catégories — Accompagnement'?: string[];
  'Sous-catégories — Linguistique'?: string[];
  'Sous-catégories — Technologies AIC'?: string[];
  'Sous-catégories — Inter & Intra'?: string[];
  'Pratiques & outils'?: string[];
  "Ma raison d'être"?: string;
  'Mes ingrédients'?: string;
  'Références phares'?: string;
  'Fiche visible sur le site'?: boolean;
  'Email visible'?: boolean;
  Offres?: string[];
}

export interface CompetenceAffichee {
  categorie: string;
  categorieCourte: string;
  sous: string[];
}

export interface Membre {
  id: string;
  prenom: string;
  nom: string;
  nomComplet: string;
  metier: string;
  /** null si la personne n'a pas opté pour l'affichage */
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
  nbOffres: number;
  accent: Accent;
}

const arr = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []);
const s = (v: unknown): string => (typeof v === 'string' ? v.trim() : '');

const SOUS_CHAMPS: { categorie: string; champ: keyof Membre47Fields }[] = [
  { categorie: 'Artistique', champ: 'Sous-catégories — Artistique' },
  { categorie: 'Corporate / Vie des organisations', champ: 'Sous-catégories — Corporate' },
  { categorie: 'Accompagnement / Vie des êtres humains', champ: 'Sous-catégories — Accompagnement' },
  { categorie: 'Linguistique', champ: 'Sous-catégories — Linguistique' },
  { categorie: "Technologies de l'Audiovisuel, de l'Information et de la Communication", champ: 'Sous-catégories — Technologies AIC' },
  { categorie: 'Inter- & Intra-personnelles', champ: 'Sous-catégories — Inter & Intra' },
];

export function mapMembre(id: string, f: Membre47Fields): Membre {
  const prenom = s(f['Prénom']);
  const nom = s(f.Nom);
  const nomComplet = [prenom, nom].filter(Boolean).join(' ') || 'Membre du Vivier';
  const email = s(f.Email);
  const emailVisible = f['Email visible'] === true;
  const reseaux = arr(f['Réseaux']).length ? arr(f['Réseaux']) : arr(f['Réseau']);
  const categories = arr(f['Compétences — catégories']);

  const competences: CompetenceAffichee[] = [];
  for (const sc of SOUS_CHAMPS) {
    const sous = arr(f[sc.champ]);
    if (categories.includes(sc.categorie) || sous.length) {
      competences.push({ categorie: sc.categorie, categorieCourte: categorieCourte(sc.categorie), sous });
    }
  }

  const ingredients = s(f['Mes ingrédients'])
    .split('\n')
    .map((l) => l.replace(/^[-•·*]\s*/, '').trim())
    .filter(Boolean)
    .slice(0, 3);

  return {
    id,
    prenom,
    nom,
    nomComplet,
    metier: s(f['Métier']),
    email: emailVisible && email ? email : null,
    reseaux,
    reseauxCourts: reseaux.map(reseauCourt),
    causes: arr(f.Causes),
    postures: arr(f.Postures),
    competences,
    categories: competences.map((c) => c.categorie),
    pratiques: arr(f['Pratiques & outils']),
    raison: s(f["Ma raison d'être"]),
    ingredients,
    references: s(f['Références phares']),
    nbOffres: arr(f.Offres).length,
    accent: personAccent(email || nomComplet),
  };
}
