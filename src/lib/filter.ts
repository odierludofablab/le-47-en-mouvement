/** Filtres des offres et des fiches : combinables, reflétés dans l'URL (partage). */
import type { Offre } from './offres';
import type { Ami } from './amis';

/** Minuscules sans accents : « Élodie » se trouve en tapant « elodie ». */
export function normaliser(v: string): string {
  return v.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().trim();
}

export interface OffreFilters {
  pos: string[]; // postures
  pub: string[]; // publics visés
  fmt: string[]; // formats
  q: string;
}

export function parseOffreFilters(params: URLSearchParams): OffreFilters {
  return {
    pos: params.getAll('pos').filter(Boolean),
    pub: params.getAll('pub').filter(Boolean),
    fmt: params.getAll('fmt').filter(Boolean),
    q: (params.get('q') ?? '').trim(),
  };
}

export function hasOffreFilter(f: OffreFilters): boolean {
  return f.pos.length > 0 || f.pub.length > 0 || f.fmt.length > 0 || f.q.length > 0;
}

export function applyOffreFilters(offres: Offre[], f: OffreFilters): Offre[] {
  const q = normaliser(f.q);
  return offres.filter((o) => {
    if (f.pos.length && !o.postures.some((p) => f.pos.includes(p))) return false;
    if (f.pub.length && !o.publics.some((p) => f.pub.includes(p))) return false;
    if (f.fmt.length && !o.formats.some((p) => f.fmt.includes(p))) return false;
    if (q) {
      const hay = normaliser([
        o.titre, o.sousTitre, o.description, o.prestataire,
        ...o.postures, ...o.typesCoaching, ...o.famillesSoin,
      ].join(' '));
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

// ── Les fiches : la matrice des compétences ───────────────────────────
export interface AmiFilters {
  cat: string[]; // catégories de compétences
  pos: string[]; // postures
  cau: string[]; // causes
  q: string;
}

export function parseAmiFilters(params: URLSearchParams): AmiFilters {
  return {
    cat: params.getAll('cat').filter(Boolean),
    pos: params.getAll('pos').filter(Boolean),
    cau: params.getAll('cau').filter(Boolean),
    q: (params.get('q') ?? '').trim(),
  };
}

export function hasAmiFilter(f: AmiFilters): boolean {
  return f.cat.length > 0 || f.pos.length > 0 || f.cau.length > 0 || f.q.length > 0;
}

export function applyAmiFilters(amis: Ami[], f: AmiFilters): Ami[] {
  const q = normaliser(f.q);
  return amis.filter((m) => {
    if (f.cat.length && !m.categories.some((c) => f.cat.includes(c))) return false;
    if (f.pos.length && !m.postures.some((p) => f.pos.includes(p))) return false;
    if (f.cau.length && !m.causes.some((c) => f.cau.includes(c))) return false;
    if (q) {
      const hay = normaliser([
        m.nomComplet, m.metier, m.raison, m.references,
        ...m.ingredients, ...m.postures, ...m.causes,
        ...m.competences.flatMap((c) => [c.categorie, ...c.sous]),
      ].join(' '));
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}
