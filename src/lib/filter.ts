/** Filtres du catalogue — combinables, reflétés dans l'URL (query params) pour le partage. */
import type { Offre } from './offres';

export interface Filters {
  fam: string[];    // clés de famille : formation | conseil | creation | art | tech | soin | event
  res: string[];    // libellés de réseau : ADNV | Ludofablab | Iroco | Indépendant·e du 47…
  pub: string[];    // publics : Entreprises | Équipes…
  q: string;        // recherche plein texte
}

export function parseFilters(params: URLSearchParams): Filters {
  return {
    fam: params.getAll('fam').filter(Boolean),
    res: params.getAll('res').filter(Boolean),
    pub: params.getAll('pub').filter(Boolean),
    q: (params.get('q') ?? '').trim().toLowerCase(),
  };
}

export function hasAnyFilter(f: Filters): boolean {
  return f.fam.length > 0 || f.res.length > 0 || f.pub.length > 0 || f.q.length > 0;
}

export function applyFilters(offres: Offre[], f: Filters): Offre[] {
  return offres.filter((o) => {
    if (f.fam.length && (!o.famille || !f.fam.includes(o.famille.key))) return false;
    if (f.res.length && !f.res.includes(o.reseau)) return false;
    if (f.pub.length && !o.publics.some((p) => f.pub.includes(p))) return false;
    if (f.q) {
      const hay = `${o.titre} ${o.sousTitre} ${o.meta} ${o.reseau} ${o.format ?? ''}`.toLowerCase();
      if (!hay.includes(f.q)) return false;
    }
    return true;
  });
}

/** Tri stable : offres avec visuel d'abord (vitrine plus vivante), puis alpha. */
export function sortOffres(offres: Offre[]): Offre[] {
  return [...offres].sort((a, b) => {
    const av = a.visuel ? 0 : 1;
    const bv = b.visuel ? 0 : 1;
    if (av !== bv) return av - bv;
    return a.titre.localeCompare(b.titre, 'fr');
  });
}
