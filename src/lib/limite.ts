/**
 * Limite de débit en mémoire de la fonction (suffisant ici : pas d'état partagé).
 * Sert aux demandes de lien : 5 par adresse IP et par heure.
 */
const fenetres = new Map<string, number[]>();

export function sousLaLimite(cle: string, max: number, dureeMs: number): boolean {
  const maintenant = Date.now();
  const recents = (fenetres.get(cle) ?? []).filter((t) => maintenant - t < dureeMs);
  if (recents.length >= max) {
    fenetres.set(cle, recents);
    return false;
  }
  recents.push(maintenant);
  fenetres.set(cle, recents);
  if (fenetres.size > 5000) fenetres.clear();
  return true;
}

/** Adresse IP de la requête, si l'hébergeur la fournit. Elle n'est ni journalisée ni stockée ailleurs. */
export function ipDe(ctx: { clientAddress?: string; request: Request }): string {
  try {
    if (ctx.clientAddress) return ctx.clientAddress;
  } catch {
    /* indisponible hors hébergeur */
  }
  return ctx.request.headers.get('x-nf-client-connection-ip') ?? 'inconnue';
}
