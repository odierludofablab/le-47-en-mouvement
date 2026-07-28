/** Utilitaires de validation serveur — messages génériques (pas de fuite d'info). */

/** Limite de taille brute (anti-abus) — cf. §5 « limite de taille ». */
export const MAX_BODY = 40_000;

export function str(v: FormDataEntryValue | null, max = 2000): string {
  if (typeof v !== 'string') return '';
  return v.trim().slice(0, max);
}

export function isEmail(v: string): boolean {
  // volontairement simple et permissif
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) && v.length <= 254;
}

/** Honeypot : un champ caché doit rester vide. Vrai = probablement un bot. */
export function isBot(form: FormData, fieldName = 'website'): boolean {
  const v = form.get(fieldName);
  return typeof v === 'string' && v.trim().length > 0;
}
