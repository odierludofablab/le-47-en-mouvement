/** Petits utilitaires des routes API : redirections après envoi de formulaire, langue de la page d'origine. */
import { chemin, estLocale, LOCALE_DEFAUT, type Locale } from '../i18n';

/** Langue de la page d'où vient le formulaire (champ caché `lang`). */
export function localeDuFormulaire(form: FormData): Locale {
  const l = form.get('lang');
  return estLocale(l) ? l : LOCALE_DEFAUT;
}

/** Redirection 303 vers une page du site, dans la langue donnée, avec des paramètres. */
export function vers(path: string, locale: Locale, params: Record<string, string | undefined> = {}): Response {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v) q.set(k, v);
  const suite = q.toString();
  return new Response(null, {
    status: 303,
    headers: { Location: chemin(path, locale) + (suite ? '?' + suite : ''), 'Cache-Control': 'no-store' },
  });
}
