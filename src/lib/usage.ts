/**
 * Compteurs d'usage : SERVEUR UNIQUEMENT.
 * Magasin `usage`, une clé par jour, par page (ou flux) et par langue :
 *   AAAA-MM-JJ/<page|flux>/<langue>  →  un nombre.
 * Rien d'autre n'est gardé : ni adresse IP, ni identifiant, ni adresse de page précise
 * (toutes les fiches comptent pour « ami », toutes les offres pour « offre »).
 * Un compteur qui échoue journalise et se tait : jamais d'erreur visible.
 */
import { magasin } from './magasin';
import { LOCALES, type Locale } from '../i18n';

export const PAGES = ['accueil', 'amis', 'ami', 'offres', 'offre', 'portes', 'porte', 'intentions', 'commencer', 'modifier', 'ma-fiche', 'mes-offres', 'coulisses'] as const;
export const FLUX = ['flux-offres', 'flux-amis'] as const;
const CONNUS: readonly string[] = [...PAGES, ...FLUX];

/** Nom de compteur d'une adresse du site (sans langue, sans paramètre), ou null. */
export function nomDePage(pathname: string): string | null {
  const p = pathname.replace(/^\/(en|vi|id)(?=\/|$)/, '').replace(/\/+$/, '') || '/';
  if (p === '/') return 'accueil';
  const [, un, deux] = p.split('/');
  if (un === 'amis') return deux ? 'ami' : 'amis';
  if (un === 'offres') return deux ? 'offre' : 'offres';
  if (un === 'portes') return deux ? 'porte' : 'portes';
  return CONNUS.includes(un) && !deux || un === 'mes-offres' ? un : null;
}

const ROBOT = /bot|crawl|spider|slurp|preview|monitor|lighthouse|headless|curl|wget|python|node-fetch|uptime/i;
const jour = (d = new Date()) => d.toISOString().slice(0, 10);

async function incrementer(nom: string, langue: string): Promise<void> {
  const m = magasin('usage');
  if (!m) return;
  const cle = `${jour()}/${nom}/${langue}`;
  const n = Number(await m.lire(cle)) || 0;
  await m.ecrire(cle, String(n + 1));
  cacheBilan = null;
}

interface Contexte { request: Request; locals: object }
/**
 * Compte une lecture. Ne bloque pas la réponse : l'écriture est confiée à l'hébergeur
 * (`waitUntil`) quand il le permet. L'agent du navigateur sert seulement à écarter les
 * robots ; il n'est pas gardé.
 */
export function compter(ctx: Contexte, nom: string | null, langue: Locale | '-'): void {
  try {
    if (!nom || !CONNUS.includes(nom)) return;
    if (ctx.request.method !== 'GET') return;
    // Sans agent (curl de test, script) on compte : un site qui reprend le flux n'en envoie pas toujours.
    const agent = ctx.request.headers.get('user-agent') ?? '';
    if (!nom.startsWith('flux-') && ROBOT.test(agent)) return;
    const tache = incrementer(nom, langue).catch((err) => console.warn('[usage] compteur ignoré :', String(err).slice(0, 160)));
    const netlify = (ctx.locals as { netlify?: { context?: { waitUntil?: (p: Promise<unknown>) => void } } }).netlify;
    netlify?.context?.waitUntil?.(tache);
  } catch (err) {
    console.warn('[usage] compteur ignoré :', String(err).slice(0, 160));
  }
}

export interface Bilan {
  /** total sur la période, par page ou flux */
  parNom: Record<string, number>;
  /** total des pages (hors flux), par langue */
  parLangue: Record<string, number>;
  jours: number;
  /** faux : compteurs en mémoire (démonstration) */
  durable: boolean;
}
let cacheBilan: { at: number; data: Bilan } | null = null;
const DIX_MINUTES = 600_000;

/** Les 30 derniers jours, ou null si les compteurs ne sont pas disponibles. */
export async function bilan(jours = 30): Promise<Bilan | null> {
  if (cacheBilan && Date.now() - cacheBilan.at < DIX_MINUTES) return cacheBilan.data;
  try {
    const m = magasin('usage');
    if (!m) return null;
    const limite = jour(new Date(Date.now() - (jours - 1) * 86_400_000));
    const cles = (await m.cles()).filter((k) => /^\d{4}-\d{2}-\d{2}\/[a-z-]+\/[a-z-]+$/.test(k) && k.slice(0, 10) >= limite);
    const data: Bilan = { parNom: {}, parLangue: {}, jours, durable: m.durable };
    for (let i = 0; i < cles.length; i += 25) {
      await Promise.all(cles.slice(i, i + 25).map(async (k) => {
        const n = Number(await m.lire(k)) || 0;
        const [, nom, langue] = k.split('/');
        if (!CONNUS.includes(nom)) return;
        data.parNom[nom] = (data.parNom[nom] ?? 0) + n;
        if (!nom.startsWith('flux-') && (LOCALES as readonly string[]).includes(langue)) {
          data.parLangue[langue] = (data.parLangue[langue] ?? 0) + n;
        }
      }));
    }
    cacheBilan = { at: Date.now(), data };
    return data;
  } catch (err) {
    console.warn('[usage] bilan indisponible :', String(err).slice(0, 160));
    return null;
  }
}
