/**
 * Client Airtable — SERVEUR UNIQUEMENT.
 * Le token est lu via variable d'environnement et n'est jamais exposé au client.
 * Sans token : bascule automatique sur les fixtures de démo (§1 repli).
 *
 * Lecture : fusionne « Offres 47 » (base 47) + « Offres » (base Catalogue ADNV),
 *           lues chacune via l'API dans leur propre base — pas de table
 *           synchronisée (indisponible sur le plan Free). Le token doit avoir
 *           un accès LECTURE aux deux bases.
 *           Filtre le Statut côté serveur (§2 règle 2), cache court 60 s.
 * Écriture : upsert d'un membre (par email) + création d'offre en Brouillon.
 */
import { STATUTS_PUBLIABLES, STATUT_MEMBRE_DEFAUT } from './theme';
import {
  mapOffre47,
  mapOffreAdnv,
  type Offre,
  type Offre47Fields,
  type OffreAdnvFields,
} from './offres';
import { OFFRES_FIXTURES } from './fixtures';

const API = 'https://api.airtable.com/v0';

function env(key: string): string | undefined {
  const meta = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  return meta?.[key] ?? (typeof process !== 'undefined' ? process.env?.[key] : undefined);
}

export function hasAirtable(): boolean {
  return Boolean(env('AIRTABLE_TOKEN'));
}

interface AirtableConfig {
  token: string;
  base47: string;
  offres47Table: string;
  membresTable: string;
  /** 2e base : Catalogue ADNV (lecture seule, via API) */
  adnvBase: string;
  adnvOffresTable: string;
}

function config(): AirtableConfig {
  return {
    token: env('AIRTABLE_TOKEN') ?? '',
    base47: env('AIRTABLE_47_BASE') ?? 'appjrK77qMEmaqHZm',
    offres47Table: env('AIRTABLE_OFFRES47_TABLE') ?? 'tblBqEsihZZ18JX6y',
    membresTable: env('AIRTABLE_MEMBRES_TABLE') ?? 'tblU63chqIt7Kw57c',
    adnvBase: env('AIRTABLE_ADNV_BASE') ?? 'appoHZO80JTvS9apL',
    adnvOffresTable: env('AIRTABLE_ADNV_OFFRES_TABLE') ?? 'tblBb7YDZsP58og1z',
  };
}

// ── Cache court en mémoire (perf ; TTL 60 s) ──────────────────────────
let cache: { at: number; data: Offre[] } | null = null;
const TTL_MS = 60_000;

interface AirtableRecord<F> {
  id: string;
  fields: F;
}

/** Filtre de publication côté serveur — un brouillon ne transite jamais. */
function filterFormula(): string {
  const clauses = STATUTS_PUBLIABLES.map((s) => `{Statut}="${s}"`);
  return `OR(${clauses.join(',')})`;
}

async function fetchTable<F>(base: string, table: string, filterByFormula?: string): Promise<AirtableRecord<F>[]> {
  const c = config();
  const out: AirtableRecord<F>[] = [];
  let offset: string | undefined;

  do {
    const url = new URL(`${API}/${base}/${table}`);
    if (filterByFormula) url.searchParams.set('filterByFormula', filterByFormula);
    url.searchParams.set('pageSize', '100');
    if (offset) url.searchParams.set('offset', offset);

    const res = await fetch(url, { headers: { Authorization: `Bearer ${c.token}` } });
    if (!res.ok) throw new Error(`Airtable ${res.status} (${table})`);
    const json = (await res.json()) as { records: AirtableRecord<F>[]; offset?: string };
    out.push(...json.records);
    offset = json.offset;
  } while (offset);

  return out;
}

/** Double garde-fou : on re-vérifie le statut publiable côté serveur. */
function isPubliable(statut?: string): boolean {
  return !statut || STATUTS_PUBLIABLES.includes(statut);
}

async function fetchAllOffres(): Promise<Offre[]> {
  const c = config();
  const out: Offre[] = [];

  // 1) Offres 47 natives
  const natives = await fetchTable<Offre47Fields>(c.base47, c.offres47Table, filterFormula());
  for (const rec of natives) {
    if (!isPubliable(rec.fields.Statut)) continue;
    out.push(mapOffre47(rec.id, rec.fields));
  }

  // 2) Offres ADNV — lues directement dans la base Catalogue ADNV (2e base, via API).
  //    Si le token n'a pas (encore) accès à cette base, on n'échoue pas tout le
  //    catalogue : les offres 47 natives restent servies.
  if (c.adnvBase && c.adnvOffresTable) {
    try {
      const adnv = await fetchTable<OffreAdnvFields>(c.adnvBase, c.adnvOffresTable, filterFormula());
      for (const rec of adnv) {
        if (!isPubliable(rec.fields.Statut)) continue;
        out.push(mapOffreAdnv(rec.id, rec.fields));
      }
    } catch (err) {
      console.error('[airtable] lecture base Catalogue ADNV échouée, ignorée:', err);
    }
  }

  return out;
}

/**
 * Offres publiables (avec cache 60 s). Sans token → fixtures de démo.
 * Ne jette jamais côté page : en cas d'erreur réseau, on retombe sur le cache/fixtures.
 */
export async function getOffresPubliables(): Promise<{ offres: Offre[]; source: 'airtable' | 'demo' }> {
  if (!hasAirtable()) {
    return { offres: OFFRES_FIXTURES, source: 'demo' };
  }
  const now = Date.now();
  if (cache && now - cache.at < TTL_MS) {
    return { offres: cache.data, source: 'airtable' };
  }
  try {
    const offres = await fetchAllOffres();
    cache = { at: now, data: offres };
    return { offres, source: 'airtable' };
  } catch (err) {
    console.error('[airtable] lecture offres échouée, repli:', err);
    if (cache) return { offres: cache.data, source: 'airtable' };
    return { offres: OFFRES_FIXTURES, source: 'demo' };
  }
}

// ── Écritures ─────────────────────────────────────────────────────────

async function createRecord(base: string, table: string, fields: Record<string, unknown>): Promise<string> {
  const c = config();
  const res = await fetch(`${API}/${base}/${table}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${c.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields, typecast: true }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Airtable create ${res.status}: ${body}`);
  }
  const json = (await res.json()) as { id: string };
  return json.id;
}

/** Échappe une valeur pour l'inclure dans une formule Airtable (guillemets). */
function esc(v: string): string {
  return v.replace(/"/g, '\\"');
}

/** Cherche un membre par email (insensible à la casse). Renvoie l'id ou null. */
async function findMembreByEmail(email: string): Promise<string | null> {
  const c = config();
  const formula = `LOWER({Email})="${esc(email.toLowerCase())}"`;
  const url = new URL(`${API}/${c.base47}/${c.membresTable}`);
  url.searchParams.set('filterByFormula', formula);
  url.searchParams.set('maxRecords', '1');
  const res = await fetch(url, { headers: { Authorization: `Bearer ${c.token}` } });
  if (!res.ok) throw new Error(`Airtable membres ${res.status}`);
  const json = (await res.json()) as { records: { id: string }[] };
  return json.records[0]?.id ?? null;
}

export interface MembreInput {
  nom: string;
  email: string;
  reseau?: string;
  metier?: string;
}

/**
 * Upsert d'un membre par email (§4 — identité clé sur l'e-mail, multi-offres) :
 * s'il existe déjà, on le réutilise (non destructif — on ne modifie rien) ;
 * sinon on crée une fiche « À accueillir ».
 * Renvoie l'id du membre, ou null en mode démo (pas de token).
 */
export async function upsertMembre(m: MembreInput): Promise<string | null> {
  if (!hasAirtable()) {
    console.info('[demo] upsertMembre', m);
    return null;
  }
  const c = config();
  const existing = await findMembreByEmail(m.email);
  if (existing) return existing;

  const fields: Record<string, unknown> = {
    Nom: m.nom,
    Email: m.email,
    'Statut de validation': STATUT_MEMBRE_DEFAUT,
  };
  if (m.reseau) fields['Réseau'] = m.reseau;
  if (m.metier) fields['Métier'] = m.metier;
  return createRecord(c.base47, c.membresTable, fields);
}

/**
 * Crée une offre en Brouillon dans « Offres 47 ». Renvoie l'id, ou null en démo.
 * Le Statut est toujours posé par le système (jamais par le déposant).
 */
export async function createOffre47Brouillon(fields: Record<string, unknown>): Promise<string | null> {
  if (!hasAirtable()) {
    console.info('[demo] createOffre47Brouillon', fields);
    return null;
  }
  const c = config();
  return createRecord(c.base47, c.offres47Table, fields);
}
