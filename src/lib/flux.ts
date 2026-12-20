/**
 * Le flux JSON public : ce que les portes d'entrée (sites partenaires) peuvent reprendre.
 * Il ne contient que ce que les personnes ont choisi d'afficher : jamais la clé de
 * modification, jamais un e-mail sans « Email visible », jamais une fiche sans
 * « Fiche visible sur le site », jamais une offre sans « Visible ».
 * Chaque objet est construit champ par champ (liste blanche).
 */
import type { Ami } from './amis';
import type { Offre } from './offres';
import { CODE_PAR_LANGUE } from './theme';

/** « Français » → « fr » ; une langue hors des quatre du site → « autre ». */
export function codeLangue(libelle: string | null): string | null {
  if (!libelle) return null;
  return CODE_PAR_LANGUE[libelle] ?? 'autre';
}

/** Adresse de la page d'une personne et d'une offre sur le site. */
export function pageAmi(a: { id: string; slug: string }): string {
  return '/amis/' + a.slug;
}
export function pageOffre(o: { id: string }): string {
  return '/offres/' + o.id;
}
/** `largeur` : taille demandée en pixels (le double de la taille affichée, pour les écrans denses). */
export function photoAmi(a: { id: string; aPhoto: boolean; photoV?: string }, largeur?: number): string | null {
  if (!a.aPhoto) return null;
  const q = new URLSearchParams();
  if (largeur) q.set('w', String(largeur));
  if (a.photoV) q.set('v', a.photoV);
  const s = q.toString();
  return '/api/photo/' + a.id + (s ? '?' + s : '');
}

export function amiPourFlux(a: Ami, origine: string) {
  const photo = a.aPhoto ? '/api/photo/' + a.id : null;
  return {
    id: a.id,
    prenom: a.prenom,
    nom: a.nom,
    nomComplet: a.nomComplet,
    metier: a.metier,
    email: a.email,
    raison: a.raison,
    ingredients: a.ingredients,
    references: a.references,
    postures: a.postures,
    causes: a.causes,
    competences: a.competences.map((c) => ({ categorie: c.categorie, sous: c.sous })),
    pratiques: a.pratiques,
    reseaux: a.reseaux,
    langues: a.langues.map(codeLangue),
    lieux: a.lieux,
    portes: a.portes,
    photo: photo ? origine + photo : null,
    page: origine + pageAmi(a),
    nbOffres: a.nbOffres,
    maj: a.maj,
  };
}

export function offrePourFlux(o: Offre, origine: string) {
  return {
    id: o.id,
    titre: o.titre,
    sousTitre: o.sousTitre,
    description: o.description,
    postures: o.postures,
    typesCoaching: o.typesCoaching,
    famillesSoin: o.famillesSoin,
    modalites: o.modalites,
    publics: o.publics,
    formats: o.formats,
    tarification: o.tarification,
    langue: codeLangue(o.langue),
    structure: o.structure || null,
    visuel: o.visuel,
    prestataire: o.prestataire,
    amiId: o.amiId,
    /** Déprécié : ancien nom de `amiId`, gardé pendant une version. */
    membreId: o.amiId,
    portes: o.portes,
    page: origine + pageOffre(o),
  };
}

export function reponseJson(corps: unknown): Response {
  return new Response(JSON.stringify(corps, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=60, s-maxage=60',
    },
  });
}
