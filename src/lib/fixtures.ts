/**
 * Jeu de démonstration, au format des enregistrements Airtable (mêmes noms de champs).
 * Servi tant qu'aucun AIRTABLE_TOKEN n'est présent : le mode démo lit et écrit
 * dans cette copie en mémoire, jamais dans la vraie base.
 * Adresses en example.org : personnes fictives.
 */
import type { Rec, TableKey } from './airtable';

const amis: Rec[] = [
  {
    id: 'recDemoCamille001', createdTime: '2026-11-03T09:00:00.000Z',
    fields: {
      'Prénom': 'Camille', Nom: 'Rivière', Email: 'camille@example.org', 'Métier': 'Vidéaste',
      'Réseaux': ['Freelances'], Causes: ['Arts & Culture'], Postures: ['Performance'],
      'Compétences — catégories': ['Artistique'],
      'Sous-catégories — Artistique': ['Cinéma / TV / Radio', 'Photographie'],
      "Ma raison d'être": 'Filmer ce que les collectifs ont de vivant, sans le figer.',
      'Mes ingrédients': 'Partir du terrain, pas du modèle\nUne seule caméra, à hauteur de regard\nUn montage relu avec vous',
      'Références phares': 'Fresque du climat, Makesense',
      Langues: ['Français', 'Anglais'], "Où j'interviens": ['Paris et Île-de-France', 'À distance'],
      "Portes d'entrée": ['recDemoPorte00001'],
      Photo: [{ id: 'attDemoCamille', type: 'image/svg+xml', url: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Q5ZTZkYyIvPjxjaXJjbGUgY3g9IjEwMCIgY3k9Ijc4IiByPSIzOCIgZmlsbD0iIzNkN2E0ZiIvPjxwYXRoIGQ9Ik0zMCAyMDBjMC00NCAzMS03MiA3MC03MnM3MCAyOCA3MCA3MnoiIGZpbGw9IiMzZDdhNGYiLz48L3N2Zz4=' }],
      'Fiche visible sur le site': true, 'Email visible': true, RGPD: true, 'RGPD — date': '2026-11-03',
      Offres: ['recDemoOffre00001'],
    },
  },
  {
    id: 'recDemoJulien0002', createdTime: '2026-11-10T09:00:00.000Z',
    fields: {
      'Prénom': 'Julien', Nom: 'Marchand', Email: 'julien@example.org', 'Métier': 'Consultant environnement',
      'Réseaux': ['Freelances'], Causes: ['Ecologie', 'Durabilité'], Postures: ['Conseil', 'Formation'],
      'Compétences — catégories': ['Corporate / Vie des organisations'],
      'Sous-catégories — Corporate': ['QVT / RSE / ESG'],
      "Ma raison d'être": 'Rendre la transition concrète, chiffrée et désirable.',
      'Mes ingrédients': 'Des chiffres vérifiables\nDes groupes de 12 maximum',
      'Fiche visible sur le site': true, RGPD: true, 'RGPD — date': '2026-11-10',
      Offres: ['recDemoOffre00002'],
    },
  },
  {
    id: 'recDemoSofia00003', createdTime: '2026-11-18T09:00:00.000Z',
    fields: {
      'Prénom': 'Sofia', Nom: 'Lambert', Email: 'sofia@example.org', 'Métier': 'Praticienne massage',
      'Réseaux': ['Freelances'], Causes: ['Soin / Care'], Postures: ['Pratique'],
      'Compétences — catégories': ['Accompagnement / Vie des êtres humains'],
      'Sous-catégories — Accompagnement': ['Santé Mentale & Intériorité'],
      "Ma raison d'être": 'Prendre soin de celles et ceux qui prennent soin.',
      'Mes ingrédients': 'Une heure, pas une de plus\nLe silence comme outil',
      // Fiche non affichée : son offre reste en ligne, son nom s'affiche sans lien.
      RGPD: true, 'RGPD — date': '2026-11-18',
      Offres: ['recDemoOffre00003'],
    },
  },
];

const offres: Rec[] = [
  {
    id: 'recDemoOffre00001', createdTime: '2026-11-03T10:00:00.000Z',
    fields: {
      Titre: 'Captation et montage vidéo', 'Sous-titre': 'Un regard documentaire sur ce que vous faites vraiment.',
      Description: 'Exemple de démonstration : le contenu réel vient de la base Airtable.',
      Prestataire: ['recDemoCamille001'], "Postures de l'offre": ['Performance'],
      'Publics visés': ['Entreprises', 'Associations'], "Format de l'intervention": ['Présentiel'],
      'Type de tarification': 'Fixe', Visible: true,
    },
  },
  {
    id: 'recDemoOffre00002', createdTime: '2026-11-10T10:00:00.000Z',
    fields: {
      Titre: "Diagnostic environnemental et plan d'action", 'Sous-titre': 'Y voir clair avant de décider.',
      Description: 'Exemple de démonstration : le contenu réel vient de la base Airtable.',
      Prestataire: ['recDemoJulien0002'], "Postures de l'offre": ['Conseil'],
      'Publics visés': ['Entreprises', 'Institutionnels'], "Format de l'intervention": ['Hybride / phygital'],
      'Type de tarification': 'Flexible', Visible: true,
    },
  },
  {
    id: 'recDemoOffre00003', createdTime: '2026-11-18T10:00:00.000Z',
    fields: {
      Titre: 'Séance de massage bien-être', 'Sous-titre': 'Une pause qui tient dans une heure.',
      Description: 'Exemple de démonstration : le contenu réel vient de la base Airtable.',
      Prestataire: ['recDemoSofia00003'], "Postures de l'offre": ['Pratique'],
      'Publics visés': ['Particuliers'], "Format de l'intervention": ['Présentiel'],
      'Type de tarification': 'En conscience', Visible: true,
    },
  },
];

const canaux: Rec[] = [
  {
    id: 'recDemoPorte00001', createdTime: '2026-10-01T09:00:00.000Z',
    fields: {
      Nom: 'Le 47 · Paris', Porteur: 'Les amis du 47', Statut: 'Actif',
      'Ligne éditoriale': 'Toutes les offres des amis du 47, sans sélection.',
      'URL du frontend': 'https://le-vivier-47.netlify.app', 'Visible sur le site': true,
    },
  },
  {
    id: 'recDemoPorte00002', createdTime: '2026-10-02T09:00:00.000Z',
    fields: {
      Nom: 'Officience · Vietnam', Porteur: 'Officience', Statut: 'En projet',
      'Ligne éditoriale': 'Les offres portées depuis le Vietnam.', 'Visible sur le site': true,
    },
  },
];

const intentions: Rec[] = [
  {
    id: 'recDemoIntent0001', createdTime: '2026-11-01T09:00:00.000Z',
    fields: {
      Objet: 'Ouvrir le Vivier aux amis du 47', 'Porteur·se': 'Camille Rivière', Type: 'Dépôt',
      Date: '2026-11-01', Statut: 'Acté', Notes: 'Exemple de démonstration.', 'Visible sur le site': true,
    },
  },
];

const relecteurs: Rec[] = [
  { id: 'recDemoRelect0001', fields: { Email: 'linh.demo@example.org', 'Prénom': 'Linh', 'Langues relues': ['Vietnamien', 'Anglais'], Date: '2026-12-18', 'Accès au document donné': true } },
  { id: 'recDemoRelect0002', fields: { Email: 'putri.demo@example.org', 'Prénom': 'Putri', 'Langues relues': ['Indonésien'], Date: '2026-12-19' } },
];

export const DEMO: Record<TableKey, Rec[]> = { amis, offres, intentions, canaux, relecteurs };
