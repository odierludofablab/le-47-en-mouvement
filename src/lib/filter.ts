/** Filtres du catalogue et de l'annuaire : combinables, reflétés dans l'URL (partage). */
import type { Offre } from './offres';
import type { Membre } from './membres';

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
    q: (params.get('q') ?? '').trim().toLowerCase(),
  };
}

export function hasOffreFilter(f: OffreFilters): boolean {
  return f.pos.length > 0 || f.pub.length > 0 || f.fmt.length > 0 || f.q.length > 0;
}

export function applyOffreFilters(offres: Offre[], f: OffreFilters): Offre[] {
  return offres.filter((o) => {
    if (f.pos.length && !o.postures.some((p) => f.pos.includes(p))) return false;
    if (f.pub.length && !o.publics.some((p) => f.pub.includes(p))) return false;
    if (f.fmt.length && !o.formats.some((p) => f.fmt.includes(p))) return false;
    if (f.q) {
      const hay = [
        o.titre, o.sousTitre, o.description, o.prestataire,
        ...o.postures, ...o.typesCoaching, ...o.famillesSoin,
      ].join(' ').toLowerCase();
      if (!hay.includes(f.q)) return false;
    }
    return true;
  });
}

/** Tri stable : alphabétique sur le titre. Aucune mise en avant : catalogue brut. */
export function sortOffres(offres: Offre[]): Offre[] {
  return [...offres].sort((a, b) => a.titre.localeCompare(b.titre, 'fr'));
}

// ── Annuaire : la matrice des compétences ─────────────────────────────
export interface MembreFilters {
  cat: string[]; // catégories de compétences
  pos: string[]; // postures
  cau: string[]; // causes
  q: string;
}

export function parseMembreFilters(params: URLSearchParams): MembreFilters {
  return {
    cat: params.getAll('cat').filter(Boolean),
    pos: params.getAll('pos').filter(Boolean),
    cau: params.getAll('cau').filter(Boolean),
    q: (params.get('q') ?? '').trim().toLowerCase(),
  };
}

export function hasMembreFilter(f: MembreFilters): boolean {
  return f.cat.length > 0 || f.pos.length > 0 || f.cau.length > 0 || f.q.length > 0;
}

export function applyMembreFilters(membres: Membre[], f: MembreFilters): Membre[] {
  return membres.filter((m) => {
    if (f.cat.length && !m.categories.some((c) => f.cat.includes(c))) return false;
    if (f.pos.length && !m.postures.some((p) => f.pos.includes(p))) return false;
    if (f.cau.length && !m.causes.some((c) => f.cau.includes(c))) return false;
    if (f.q) {
      const hay = [
        m.nomComplet, m.metier, m.raison, m.references,
        ...m.ingredients, ...m.postures, ...m.causes,
        ...m.competences.flatMap((c) => [c.categorie, ...c.sous]),
      ].join(' ').toLowerCase();
      if (!hay.includes(f.q)) return false;
    }
    return true;
  });
}
