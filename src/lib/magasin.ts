/**
 * Petits magasins clé → valeur (Netlify Blobs) : SERVEUR UNIQUEMENT.
 * Si Blobs n'est pas disponible (en local, ou en panne), tout renvoie « rien » :
 * l'appelant journalise et continue, jamais d'erreur visible.
 * En mode démonstration, un magasin en mémoire prend le relais pour dérouler les pages.
 */
import { getStore } from '@netlify/blobs';
import { hasAirtable } from './airtable';

export interface Magasin {
  lire(cle: string): Promise<string | null>;
  ecrire(cle: string, valeur: string): Promise<void>;
  cles(prefixe?: string): Promise<string[]>;
  /** faux : magasin en mémoire (démonstration) */
  durable: boolean;
}

function memoire(nom: string): Magasin {
  const g = globalThis as unknown as { __vivierBlobs?: Record<string, Map<string, string>> };
  g.__vivierBlobs ??= {};
  const m = (g.__vivierBlobs[nom] ??= new Map());
  return {
    durable: false,
    lire: async (c) => m.get(c) ?? null,
    ecrire: async (c, v) => void m.set(c, v),
    cles: async (p = '') => [...m.keys()].filter((k) => k.startsWith(p)),
  };
}

let averti = false;
/** Le magasin, ou null s'il n'y en a pas. */
export function magasin(nom: string): Magasin | null {
  try {
    const s = getStore(nom);
    return {
      durable: true,
      lire: (c) => s.get(c, { type: 'text' }),
      ecrire: async (c, v) => void (await s.set(c, v)),
      cles: async (prefixe) => {
        const { blobs } = await s.list(prefixe ? { prefix: prefixe } : undefined);
        return blobs.map((b) => b.key);
      },
    };
  } catch (err) {
    if (!hasAirtable()) return memoire(nom);
    if (!averti) console.warn('[blobs] indisponible, on continue sans :', String(err).slice(0, 160));
    averti = true;
    return null;
  }
}
