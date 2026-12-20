/**
 * Libellés des listes de choix (postures, causes, publics…) par langue.
 * Les valeurs écrites en base restent les libellés français de `theme.ts`.
 */
import type { Locale } from './index';

const LISTES: Partial<Record<Locale, Record<string, string>>> = {};

/** Libellé d'une valeur de liste dans la langue demandée (à défaut : le libellé français). */
export function tl(valeur: string, locale: Locale): string {
  return LISTES[locale]?.[valeur] ?? valeur;
}
