/**
 * La clé de modification : 32 caractères [a-z0-9], tirés au hasard par le serveur.
 * Une fiche, un e-mail, une clé. Elle n'expire pas ; elle se remplace à la demande.
 * Elle ne sort jamais dans le flux JSON ni dans une page publique.
 */
import { randomBytes, timingSafeEqual } from 'node:crypto';

const ALPHABET = 'abcdefghijklmnopqrstuvwxyz0123456789';

export function genererCle(): string {
  let cle = '';
  // Tirage sans biais : on écarte les octets au-delà du dernier multiple de 36.
  while (cle.length < 32) {
    for (const octet of randomBytes(48)) {
      if (octet < 252 && cle.length < 32) cle += ALPHABET[octet % 36];
    }
  }
  return cle;
}

export function estCle(v: unknown): v is string {
  return typeof v === 'string' && /^[a-z0-9]{32}$/.test(v);
}

export function memeCle(a: string, b: string): boolean {
  if (!estCle(a) || !estCle(b)) return false;
  return timingSafeEqual(Buffer.from(a), Buffer.from(b));
}
