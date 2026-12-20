import type { APIRoute } from 'astro';
import { lire } from '../../../lib/airtable';

export const prerender = false;

/**
 * GET /api/photo/<id>?w=320 : le portrait d'une personne (première pièce jointe du
 * champ « Photo »). Les adresses de fichiers d'Airtable sont temporaires : cette route
 * redirige (302) vers l'adresse du moment, gardée 30 minutes en mémoire.
 * Seules les fiches « visibles sur le site » ont une photo servie.
 */
interface Piece {
  url?: string;
  type?: string;
  thumbnails?: { large?: { url?: string }; full?: { url?: string } };
}
const TRENTE_MINUTES = 30 * 60_000;
const cache = new Map<string, { at: number; url: string | null }>();

const introuvable = () => new Response(null, { status: 404, headers: { 'Cache-Control': 'public, max-age=300' } });

export const GET: APIRoute = async ({ params, url }) => {
  const id = params.id ?? '';
  // Jusqu'à 512 px : la vignette « large » d'Airtable ; au-delà : l'image entière.
  const grande = Number(url.searchParams.get('w')) > 512;
  const cle = id + (grande ? ':g' : ':p');

  let hit = cache.get(cle);
  if (!hit || Date.now() - hit.at > TRENTE_MINUTES) {
    let adresse: string | null = null;
    try {
      const rec = await lire('amis', id);
      const pieces = rec?.fields['Photo'];
      const piece = Array.isArray(pieces) ? (pieces[0] as Piece) : undefined;
      if (rec && rec.fields['Fiche visible sur le site'] === true && piece?.url && (piece.type ?? 'image/').startsWith('image/')) {
        adresse = (grande ? piece.thumbnails?.full?.url : piece.thumbnails?.large?.url) ?? piece.url;
      }
    } catch (err) {
      console.error('[photo] lecture échouée :', err);
      return introuvable();
    }
    hit = { at: Date.now(), url: adresse };
    cache.set(cle, hit);
    if (cache.size > 2000) cache.clear();
  }

  if (!hit.url) return introuvable();
  return new Response(null, {
    status: 302,
    headers: { Location: hit.url, 'Cache-Control': 'public, max-age=1800' },
  });
};
