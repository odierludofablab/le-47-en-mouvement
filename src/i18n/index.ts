/**
 * Textes d'interface. Une clé par chaîne, un dictionnaire par langue.
 * Le français est la source ; une clé absente d'une autre langue retombe sur le français.
 * Les valeurs écrites en base (listes de choix) restent en français : voir `listes.ts`.
 */
import { fr } from './fr';
import { en } from './en';
import { id } from './id';
import { vi } from './vi';

export const LOCALES = ['fr', 'en', 'vi', 'id'] as const;
export type Locale = (typeof LOCALES)[number];
export const LOCALE_DEFAUT: Locale = 'fr';
export type Cle = keyof typeof fr;
export type Dico = Partial<Record<Cle, string>>;

export function estLocale(v: unknown): v is Locale {
  return typeof v === 'string' && (LOCALES as readonly string[]).includes(v);
}

/** Typographie française : espace insécable avant : ; ? ! et à l'intérieur des guillemets. */
function typoFr(s: string): string {
  return s.replace(/ ([:;?!»])/g, ' $1').replace(/« /g, '« ');
}
const frTypo = Object.fromEntries(Object.entries(fr).map(([k, v]) => [k, typoFr(v)])) as Record<Cle, string>;

const DICOS: Record<Locale, Dico> = { fr: frTypo, en, vi, id };

/** `t('cle', 'fr', { prenom: 'Camille' })` remplace `{prenom}` dans la chaîne. */
export function t(cle: Cle, locale: Locale = LOCALE_DEFAUT, vars?: Record<string, string | number>): string {
  let s: string = DICOS[locale][cle] ?? DICOS.fr[cle] ?? cle;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split('{' + k + '}').join(String(v));
  return s;
}
export function useT(locale: Locale) {
  return (cle: Cle, vars?: Record<string, string | number>) => t(cle, locale, vars);
}

/** À utiliser pour toute valeur saisie par une personne placée dans une chaîne rendue en HTML. */
export function esc(v: string): string {
  return v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Adresse d'une page dans une langue : `/offres` → `/en/offres` (le français reste à la racine). */
export function chemin(path: string, locale: Locale): string {
  if (locale === LOCALE_DEFAUT || !path.startsWith('/') || path.startsWith('/api/')) return path;
  return path === '/' ? '/' + locale + '/' : '/' + locale + path;
}

export function localeDe(astro: { locals: object }): Locale {
  const l = (astro.locals as { locale?: unknown }).locale;
  return estLocale(l) ? l : LOCALE_DEFAUT;
}
