/**
 * Fixtures de démonstration, servies tant qu'aucun token Airtable n'est présent
 * (dev, previews, tests). Dès que AIRTABLE_TOKEN existe, le site lit la vraie base.
 */
import { personAccent } from './theme';
import type { Offre } from './offres';
import type { Membre } from './membres';

const m = (
  prenom: string, nom: string, metier: string, raison: string,
  postures: string[], causes: string[], cat: string, sous: string[],
): Membre => ({
  id: `demo-${prenom.toLowerCase()}`,
  prenom, nom,
  nomComplet: `${prenom} ${nom}`,
  metier,
  email: null,
  reseaux: ['Freelances'],
  reseauxCourts: ['Freelances'],
  causes,
  postures,
  competences: [{ categorie: cat, categorieCourte: cat.split(' /')[0], sous }],
  categories: [cat],
  pratiques: [],
  raison,
  ingredients: ['Partir du terrain, pas du modèle', 'Des groupes de 12 maximum'],
  references: '',
  nbOffres: 1,
  accent: personAccent(`${prenom} ${nom}`),
});

export const MEMBRES_FIXTURES: Membre[] = [
  m('Camille', 'R.', 'Vidéaste', 'Filmer ce que les collectifs ont de vivant, sans le figer.',
    ['Performance'], ['Arts & Culture'], 'Artistique', ['Cinéma / TV / Radio']),
  m('Julien', 'M.', 'Consultant environnement', 'Rendre la transition concrète, chiffrée et désirable.',
    ['Conseil', 'Formation'], ['Ecologie', 'Durabilité'], 'Corporate / Vie des organisations', ['QVT / RSE / ESG']),
  m('Sofia', 'L.', 'Praticienne massage', 'Prendre soin de celles et ceux qui prennent soin.',
    ['Pratique'], ['Soin / Care'], 'Accompagnement / Vie des êtres humains', ['Santé Mentale & Intériorité']),
];

const o = (
  id: string, titre: string, sousTitre: string, prestataire: string,
  postures: string[], publics: string[], formats: string[], tarification: string,
): Offre => ({
  id, titre, sousTitre,
  description: 'Exemple de démonstration : le contenu réel vient de la base Airtable.',
  postures,
  typesCoaching: [],
  famillesSoin: [],
  modalites: [],
  publics,
  formats,
  tarification,
  membreId: null,
  prestataire,
  accent: personAccent(prestataire),
});

export const OFFRES_FIXTURES: Offre[] = [
  o('demo-video', 'Captation & montage vidéo', 'Un regard documentaire sur ce que vous faites vraiment.',
    'Camille R.', ['Performance'], ['Entreprises', 'Associations'], ['Présentiel'], 'Fixe'),
  o('demo-diag', 'Diagnostic environnemental & plan d\'action', 'Y voir clair avant de décider.',
    'Julien M.', ['Conseil'], ['Entreprises', 'Institutionnels'], ['Hybride / phygital'], 'Flexible'),
  o('demo-massage', 'Séance de massage bien-être', 'Une pause qui tient dans une heure.',
    'Sofia L.', ['Pratique'], ['Particuliers'], ['Présentiel'], 'En conscience'),
];
