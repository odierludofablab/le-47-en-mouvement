import type { APIRoute } from 'astro';
import { timingSafeEqual } from 'node:crypto';
import { lister } from '../../lib/airtable';
import { env } from '../../lib/env';
import { sousLaLimite, ipDe } from '../../lib/limite';

export const prerender = false;

// Jamais exportés : la clé personnelle et ce qui l'entoure, les pièces jointes (adresses temporaires).
const EXCLUS = new Set(['Clé de modification', 'Clé demandée le', 'Photo']);

function memeSecret(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

function cellule(v: unknown): string {
  let s: string;
  if (v === null || v === undefined || v === false) s = '';
  else if (v === true) s = 'oui';
  else if (Array.isArray(v)) s = v.filter((x) => typeof x !== 'object').map(String).join(' | ');
  else if (typeof v === 'object') s = '';
  else s = String(v);
  // Une cellule qui commence par = + - @ serait lue comme une formule par un tableur.
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return '"' + s.replace(/"/g, '""') + '"';
}

/**
 * GET /api/export.csv?k=<ADMIN_KEY> : toutes les fiches et toutes les offres, affichées ou non,
 * sans les clés de modification. Pour les personnes qui maintiennent l'outil.
 * Sans ADMIN_KEY configurée, ou avec une mauvaise clé : 404, comme une adresse qui n'existe pas.
 */
export const GET: APIRoute = async (ctx) => {
  const nulle = () => new Response('Not found', { status: 404, headers: { 'Cache-Control': 'no-store' } });
  const attendue = env('ADMIN_KEY');
  const recue = ctx.url.searchParams.get('k') ?? '';
  if (!attendue || attendue.length < 16) return nulle();
  if (!sousLaLimite('export:' + ipDe(ctx), 10, 3_600_000)) return nulle();
  if (!memeSecret(attendue, recue)) return nulle();

  try {
    const [amis, offres] = await Promise.all([lister('amis'), lister('offres')]);
    const nomAmi = new Map(amis.map((a) => [a.id, [a.fields['Prénom'], a.fields['Nom']].filter(Boolean).join(' ')]));
    const lignes: string[] = [];
    const blocs: [string, typeof amis][] = [['fiche', amis], ['offre', offres]];
    for (const [type, recs] of blocs) {
      const champs = [...new Set(recs.flatMap((r) => Object.keys(r.fields)))]
        .filter((c) => !EXCLUS.has(c))
        .sort((a, b) => a.localeCompare(b, 'fr'));
      lignes.push(['type', 'id', 'créé le', ...champs].map(cellule).join(';'));
      for (const r of recs) {
        const valeurs = champs.map((c) => {
          const v = r.fields[c];
          // Le lien vers la fiche sort en clair : le nom de la personne plutôt que son identifiant.
          if (c === 'Prestataire' && Array.isArray(v)) return v.map((id) => nomAmi.get(String(id)) || String(id));
          return v;
        });
        lignes.push([type, r.id, r.createdTime ?? '', ...valeurs].map(cellule).join(';'));
      }
      lignes.push('');
    }
    return new Response('﻿' + lignes.join('\r\n'), {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="vivier-' + new Date().toISOString().slice(0, 10) + '.csv"',
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex',
      },
    });
  } catch (err) {
    console.error('[export] échec :', err);
    return new Response('Export indisponible pour le moment.', { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
};
