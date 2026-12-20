import type { APIRoute } from 'astro';
import { adressePhoto } from '../../../lib/photo';

export const prerender = false;

/**
 * GET /api/photo/<id>?w=320 : le portrait d'une personne (première pièce jointe du
 * champ « Photo »). Redirection 302 vers l'adresse temporaire d'Airtable, gardée
 * 30 minutes. Seules les fiches « visibles sur le site » ont une photo servie.
 * Jusqu'à 512 px : la vignette « large » d'Airtable ; au-delà : l'image entière.
 */
const introuvable = () => new Response(null, { status: 404, headers: { 'Cache-Control': 'public, max-age=300' } });
const CACHE = { 'Cache-Control': 'public, max-age=1800' };

export const GET: APIRoute = async ({ params, url }) => {
  let adresse: string | null;
  try {
    adresse = await adressePhoto(params.id ?? '', Number(url.searchParams.get('w')) > 512);
  } catch (err) {
    console.error('[photo] lecture échouée :', err);
    return introuvable();
  }
  if (!adresse) return introuvable();

  // Mode démonstration : l'image est gardée en mémoire, on la sert telle quelle.
  const demo = /^data:(image\/(?:jpeg|png|webp|svg\+xml));base64,(.+)$/.exec(adresse);
  if (demo) {
    return new Response(Buffer.from(demo[2], 'base64'), { headers: { 'Content-Type': demo[1], ...CACHE } });
  }
  if (!adresse.startsWith('https://')) return introuvable();
  return new Response(null, { status: 302, headers: { Location: adresse, ...CACHE } });
};
