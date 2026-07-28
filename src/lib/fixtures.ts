/**
 * Fixtures de démonstration — les 14 offres du prototype (§1 repli).
 * Servies tant qu'aucun token Airtable n'est présent (dev, previews, tests).
 * Dès que AIRTABLE_TOKEN existe, le site lit la vraie base « Le 47 » et,
 * si la synchro est branchée, la table « Offres ADNV (synchro) ».
 *
 * Elles sont déjà au format « prêt à afficher » (pas de passage par le mapping
 * Airtable) : c'est de la donnée de démo, pas une source de vérité.
 */
import { familleByKey, reseauColor, type FamilleKey } from './theme';
import type { Offre, FamilleInfo } from './offres';

const CLD = 'https://res.cloudinary.com/dgamudte2/image/upload/';

interface Demo {
  id: string;
  t: string;
  s: string;
  who: string;
  fam: FamilleKey;
  res: string;
  pub: string[];
  prix: string;
  img?: string;
}

const DEMOS: Demo[] = [
  { id: 'demo-sideral', t: 'Sidéral Équipes', s: 'La BO de votre équipe : une expérience musicale pour renforcer la cohésion', who: 'Étienne · ADNV', fam: 'art', res: 'ADNV', pub: ['Équipes', 'Entreprises'], prix: '1 200 – 3 600 €', img: CLD + 'v1778321649/adnv-card-coop-sideral-equipes-mai2026_tlodv6.png' },
  { id: 'demo-2030', t: '2030 Glorieuses', s: "Libérer les imaginaires pour retrouver confiance en l'avenir", who: 'Hortense · ADNV', fam: 'formation', res: 'ADNV', pub: ['Entreprises', 'Équipes'], prix: 'Sur devis', img: CLD + 'v1778321651/adnv-card-imag-2030-mai2026_y8cifb.png' },
  { id: 'demo-postures', t: 'Renouveler nos postures managériales', s: 'Manager par la confiance, sans perdre en performance', who: 'Marie-Pierre · ADNV', fam: 'formation', res: 'ADNV', pub: ['Entreprises'], prix: '500 – 1 000 €', img: CLD + 'v1778321647/adnv-card-appr-renouveler-postures-mai2026_fgzeqk.png' },
  { id: 'demo-films', t: 'Films qui racontent votre collectif', s: 'Un regard documentaire sur ce que vous faites vraiment', who: 'Léa · vidéaste indépendante', fam: 'creation', res: 'Indépendant·e du 47', pub: ['Entreprises', 'Associations', 'Membres du 47'], prix: 'À partir de 1 500 €' },
  { id: 'demo-portraits', t: "Portraits & reportage d'événement", s: "Des images qui donnent envie d'y être — sans figer les gens", who: 'Karim · photographe', fam: 'creation', res: 'Indépendant·e du 47', pub: ['Entreprises', 'Associations', 'Particuliers'], prix: '600 € / demi-journée' },
  { id: 'demo-ecrire', t: 'Écrire votre histoire de marque', s: 'Trouver les mots justes, ceux qui vous ressemblent', who: 'Camille · autrice & plume', fam: 'creation', res: 'Indépendant·e du 47', pub: ['Entreprises', 'Particuliers'], prix: 'Sur devis' },
  { id: 'demo-diagnostic', t: 'Diagnostic stratégique en 3 semaines', s: 'Y voir clair avant de décider : forces, angles morts, priorités', who: 'Thomas · consultant', fam: 'conseil', res: 'Indépendant·e du 47', pub: ['Entreprises', 'Collectivités'], prix: '3 500 – 6 000 €' },
  { id: 'demo-concert', t: 'Concert-atelier sur mesure', s: "La musique comme fil rouge d'un temps fort d'équipe", who: 'Étienne · musicien', fam: 'art', res: 'Indépendant·e du 47', pub: ['Entreprises', 'Équipes', 'Particuliers'], prix: 'À partir de 900 €' },
  { id: 'demo-web', t: 'Site web éco-conçu', s: 'Une présence en ligne sobre, rapide et durable', who: 'Iroco', fam: 'tech', res: 'Iroco', pub: ['Associations', 'Entreprises', 'Membres du 47'], prix: 'Sur devis' },
  { id: 'demo-mail', t: 'Boîte mail open source pour votre asso', s: 'Reprendre la main sur vos emails, sans dépendre des géants', who: 'Iroco', fam: 'tech', res: 'Iroco', pub: ['Associations', 'Collectivités'], prix: 'Abonnement dès 5 €/mois' },
  { id: 'demo-coaching', t: 'Coaching individuel de dirigeant', s: 'Un espace pour penser à voix haute et décider mieux', who: 'Sophie · coach certifiée', fam: 'soin', res: 'Indépendant·e du 47', pub: ['Particuliers', 'Entreprises'], prix: '150 € / séance' },
  { id: 'demo-facilitation', t: 'Facilitation graphique en direct', s: 'Vos idées prennent forme sous les yeux du groupe', who: 'Nadia · facilitatrice', fam: 'formation', res: 'Indépendant·e du 47', pub: ['Équipes', 'Entreprises', 'Collectivités'], prix: '700 € / jour' },
  { id: 'demo-identite', t: 'Identité visuelle & logo', s: 'Un univers de marque cohérent, du signe à la carte de visite', who: 'Malo · designer', fam: 'creation', res: 'Ludofablab', pub: ['Entreprises', 'Associations', 'Particuliers'], prix: 'À partir de 1 200 €' },
  { id: 'demo-2030musique', t: 'Journée « 2030 en musique »', s: 'Prospective désirable et création sonore, pour un séminaire qui marque', who: 'Collectif · ADNV × 47', fam: 'event', res: 'ADNV', pub: ['Entreprises', 'Équipes'], prix: 'Sur devis' },
];

function toOffre(d: Demo): Offre {
  const f = familleByKey(d.fam);
  const famille: FamilleInfo | null = f
    ? { key: f.key, label: f.label, ico: f.ico, color: f.color }
    : null;
  return {
    id: d.id,
    source: d.res === 'ADNV' ? 'adnv' : 'native',
    titre: d.t,
    sousTitre: d.s,
    famille,
    reseau: d.res,
    reseauColor: reseauColor(d.res),
    meta: d.who,
    format: null,
    publics: d.pub,
    prixLabel: d.prix,
    prixValeur: null,
    description: '',
    benefices: '',
    visuel: d.img ?? null,
    pageDetail: null,
  };
}

export const OFFRES_FIXTURES: Offre[] = DEMOS.map(toOffre);
