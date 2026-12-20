/**
 * La carte des amis : où placer chaque personne, les points d'amorce, la légende.
 * Le fond (trame de points des terres) est calculé à la construction par scripts/carte.mjs.
 *
 * Ajouter une ville : une entrée dans VILLES (theme.ts), la rattacher à un libellé de
 * « Où j'interviens » dans LIEUX_COORD, puis lui donner une étiquette dans ETIQUETTES ci-dessous.
 */
import fond from '../assets/carte-points.json';
import { VILLES, LIEUX_COORD, ACCENTS, type CleVille } from './theme';
import type { Ami } from './amis';
import type { Porte } from './donnees';

export const FOND = fond as {
  largeur: number; hauteur: number; echelle: number; lonMin: number; latMax: number; pas: number; nb: number; d: string;
};

/** Projection équirectangulaire, dans les unités du viewBox (mêmes constantes que scripts/carte.mjs). */
export function projeter(v: { lat: number; lon: number }): { x: number; y: number } {
  return { x: (v.lon - FOND.lonMin) * FOND.echelle, y: (FOND.latMax - v.lat) * FOND.echelle };
}
const arrondi = (v: number) => Math.round(v * 10) / 10;

export interface PointVivant {
  x: number;
  y: number;
  ville: CleVille;
  nom: string;
  metier: string;
  slug: string;
  /** rang de la teinte de la personne dans ACCENTS (classe c0 à c5) */
  teinte: number;
  /** durée et décalage de la pulsation, en secondes, dérivés de l'index */
  duree: number;
  delai: number;
}
export interface Amorce { x: number; y: number; ville: CleVille }
export interface Legende { paris: number; vietnam: number; indonesie: number; singapour: number; distance: number }

/** La ville d'une porte d'entrée, d'après son nom (« Le 47 · Paris », « Officience · Vietnam »…). */
export function villeDePorte(p: Pick<Porte, 'nom'>): CleVille | null {
  const n = p.nom.toLowerCase();
  if (/paris|le 47/.test(n)) return 'paris';
  if (/viet/.test(n)) return 'hcm';
  if (/indon/.test(n)) return 'jakarta';
  if (/singap/.test(n)) return 'singapour';
  return null;
}

/**
 * Les points vivants : une entrée par fiche affichée et par lieu cartographiable.
 * Plusieurs personnes au même endroit forment une grappe déterministe autour de la ville
 * (angle = rang × 137°, rayon de 6 à 14 unités) au lieu de se superposer.
 */
export function carteDesAmis(amis: Ami[], portes: Porte[], porteSlug?: string) {
  const choisis = porteSlug ? amis.filter((a) => a.portes.some((p) => p.slug === porteSlug)) : amis;
  const parVille = new Map<CleVille, number>();
  const points: PointVivant[] = [];
  let auVietnam = 0;
  let i = 0;

  for (const a of choisis) {
    const villes = new Set<CleVille>();
    for (const lieu of a.lieux) {
      const options = LIEUX_COORD[lieu as keyof typeof LIEUX_COORD];
      if (!options) continue;
      let v: CleVille;
      if (lieu === 'France') v = a.lieux.includes('Paris et Île-de-France') ? 'lyon' : 'paris';
      else if (lieu === 'Vietnam') v = options[auVietnam++ % options.length];
      else v = options[0];
      villes.add(v);
    }
    for (const v of villes) {
      const rang = parVille.get(v) ?? 0;
      parVille.set(v, rang + 1);
      const c = projeter(VILLES[v]);
      const angle = (rang * 137 * Math.PI) / 180;
      const rayon = 6 + ((rang * 5) % 9);
      const lent = v === 'paris' || v === 'lyon' ? 1.25 : 1;
      points.push({
        x: arrondi(c.x + Math.cos(angle) * rayon),
        y: arrondi(c.y + Math.sin(angle) * rayon),
        ville: v,
        nom: a.nomComplet,
        metier: a.metier,
        slug: a.slug,
        teinte: Math.max(0, ACCENTS.findIndex((t) => a.accent.fg === `hsl(${t.h}, ${t.s}%, ${t.l}%)`)),
        duree: arrondi((7 + ((i * 1.3) % 4)) * lent),
        delai: -arrondi((i * 1.7) % 9),
      });
      i++;
    }
  }

  // Points d'amorce : une porte active ou en projet sans aucune fiche ; Singapour, relais sans porte, tant que personne n'y est.
  const amorces: Amorce[] = [];
  const vues = new Set<CleVille>();
  for (const p of portes) {
    if (porteSlug && p.slug !== porteSlug) continue;
    if (p.statut !== 'Actif' && p.statut !== 'En projet') continue;
    const v = villeDePorte(p);
    if (!v || vues.has(v)) continue;
    if (amis.some((a) => a.portes.some((x) => x.slug === p.slug))) continue;
    vues.add(v);
    amorces.push({ ...projeter(VILLES[v]), ville: v });
  }
  if (!porteSlug && !parVille.has('singapour') && !vues.has('singapour')) {
    amorces.push({ ...projeter(VILLES.singapour), ville: 'singapour' });
  }

  const compte = (...lieux: string[]) => choisis.filter((a) => a.lieux.some((l) => lieux.includes(l))).length;
  const legende: Legende = {
    paris: compte('Paris et Île-de-France', 'France'),
    vietnam: compte('Vietnam'),
    indonesie: compte('Indonésie'),
    singapour: compte('Singapour'),
    distance: compte('À distance'),
  };

  const porte = porteSlug ? portes.find((p) => p.slug === porteSlug) : undefined;
  const villePorte = porte ? villeDePorte(porte) : null;
  return {
    points,
    amorces: amorces.map((a) => ({ ...a, x: arrondi(a.x), y: arrondi(a.y) })),
    legende,
    enAvant: villePorte ? { ...projeter(VILLES[villePorte]), ville: villePorte } : null,
  };
}

const V = (k: CleVille) => projeter(VILLES[k]);
/** Arcs : Paris → Hanoï → Singapour → Jakarta en courbes douces ; Hô Chi Minh-Ville relié à Hanoï par un trait court. */
export function arcs(): string[] {
  const q = (a: CleVille, b: CleVille, dx: number, dy: number) => {
    const p = V(a), r = V(b);
    const cx = (p.x + r.x) / 2 + dx, cy = (p.y + r.y) / 2 + dy;
    return `M${arrondi(p.x)} ${arrondi(p.y)}Q${arrondi(cx)} ${arrondi(cy)} ${arrondi(r.x)} ${arrondi(r.y)}`;
  };
  const h = V('hanoi'), m = V('hcm');
  return [
    q('paris', 'hanoi', 0, -95),
    q('hanoi', 'singapour', 46, 0),
    q('singapour', 'jakarta', 26, -4),
    `M${arrondi(h.x)} ${arrondi(h.y)}L${arrondi(m.x)} ${arrondi(m.y)}`,
  ];
}

/** Étiquettes : position fixe par ville, choisie pour ne jamais chevaucher une grappe. */
export const ETIQUETTES: { cle: string; x: number; y: number; ancre: 'start' | 'end' | 'middle'; mobile: boolean; large: boolean }[] = [
  { cle: 'paris', x: V('paris').x + 18, y: V('paris').y - 16, ancre: 'start', mobile: false, large: true },
  { cle: 'paris', x: V('paris').x + 20, y: V('paris').y + 26, ancre: 'start', mobile: true, large: false },
  { cle: 'hanoi', x: V('hanoi').x + 22, y: V('hanoi').y + 2, ancre: 'start', mobile: false, large: true },
  { cle: 'hcm', x: V('hcm').x + 30, y: V('hcm').y + 8, ancre: 'start', mobile: false, large: true },
  { cle: 'singapour', x: V('singapour').x - 22, y: V('singapour').y + 6, ancre: 'end', mobile: false, large: true },
  { cle: 'jakarta', x: V('jakarta').x + 22, y: V('jakarta').y + 12, ancre: 'start', mobile: false, large: true },
  { cle: 'vietnam', x: V('hanoi').x - 22, y: (V('hanoi').y + V('hcm').y) / 2 + 6, ancre: 'end', mobile: true, large: false },
  { cle: 'jakarta', x: V('jakarta').x - 22, y: V('jakarta').y + 12, ancre: 'end', mobile: true, large: false },
];
