/**
 * Le portrait d'une personne : première pièce jointe du champ « Photo ».
 * Les adresses de fichiers d'Airtable sont temporaires : on garde celle du moment
 * 30 minutes en mémoire, et on l'oublie dès que la personne change sa photo.
 */
import { lire, poserPhoto, modifier } from './airtable';

interface Piece {
  url?: string;
  type?: string;
  thumbnails?: { large?: { url?: string }; full?: { url?: string } };
}
const TRENTE_MINUTES = 30 * 60_000;
const cache = new Map<string, { at: number; url: string | null }>();

/** Adresse de l'image d'une fiche visible, ou null. `grande` : au-delà de 512 px de large. */
export async function adressePhoto(id: string, grande: boolean): Promise<string | null> {
  const cle = id + (grande ? ':g' : ':p');
  const hit = cache.get(cle);
  if (hit && Date.now() - hit.at < TRENTE_MINUTES) return hit.url;

  let adresse: string | null = null;
  const rec = await lire('amis', id);
  const pieces = rec?.fields['Photo'];
  const piece = Array.isArray(pieces) ? (pieces[0] as Piece) : undefined;
  if (rec && rec.fields['Fiche visible sur le site'] === true && piece?.url && (piece.type ?? 'image/').startsWith('image/')) {
    adresse = (grande ? piece.thumbnails?.full?.url : piece.thumbnails?.large?.url) ?? piece.url;
  }
  if (cache.size > 2000) cache.clear();
  cache.set(cle, { at: Date.now(), url: adresse });
  return adresse;
}

export function oublierPhoto(id: string): void {
  cache.delete(id + ':g');
  cache.delete(id + ':p');
}

export const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
/** 3 Mo : au-delà, l'envoi dépasserait ce qu'une fonction Netlify accepte une fois encodé. */
export const PHOTO_MAX_OCTETS = 3 * 1024 * 1024;

export type ResultatPhoto = 'ok' | 'rien' | 'refus';

/** Enregistre le portrait envoyé par le formulaire. « refus » : mauvais format ou fichier trop lourd. */
export async function enregistrerPhoto(id: string, fichier: FormDataEntryValue | null): Promise<ResultatPhoto> {
  if (!fichier || typeof fichier === 'string' || fichier.size === 0) return 'rien';
  if (!PHOTO_TYPES.includes(fichier.type) || fichier.size > PHOTO_MAX_OCTETS) return 'refus';
  const base64 = Buffer.from(await fichier.arrayBuffer()).toString('base64');
  const ext = fichier.type.split('/')[1].replace('jpeg', 'jpg');
  await poserPhoto(id, { nom: 'portrait.' + ext, type: fichier.type, base64 });
  oublierPhoto(id);
  return 'ok';
}

export async function retirerPhoto(id: string): Promise<void> {
  await modifier('amis', id, { Photo: [] });
  oublierPhoto(id);
}
