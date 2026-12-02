/**
 * Client Airtable : SERVEUR UNIQUEMENT.
 * Le token est lu via variable d'environnement et n'est jamais exposé au client.
 * Sans token : bascule automatique sur les fixtures de démo.
 *
 * Le Vivier lit UNE seule base : « Le 47 : Offres & Membres ».
 * Les canaux (ADNV en premier) construisent leur sélection PAR-DESSUS le
 * catalogue, via le flux JSON public : le site n'importe plus d'autres bases.
 *
 * Écriture : upsert d'un membre par email (création ou mise à jour de sa fiche)
 * + création d'offre en publication directe (gouvernance : pas de validation,
 * modération a posteriori).
 */
import { STATUTS_PUBLIABLES, STATUT_PUBLIE, STATUT_MEMBRE_DEFAUT } from './theme';
import { mapOffre47, type Offre, type Offre47Fields } from './offres';
import { mapMembre, type Membre, type Membre47Fields } from './membres';
import { OFFRES_FIXTURES, MEMBRES_FIXTURES } from './fixtures';

const API = 'https://api.airtable.com/v0';

function env(key: string): string | undefined {
  const meta = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  return meta?.[key] ?? (typeof process !== 'undefined' ? process.env?.[key] : undefined);
}

export function hasAirtable(): boolean {
  return Boolean(env('AIRTABLE_TOKEN'));
}

function config() {
  return {
    token: env('AIRTABLE_TOKEN') ?? '',
    base47: env('AIRTABLE_47_BASE') ?? 'appjrK77qMEmaqHZm',
    offres47Table: env('AIRTABLE_OFFRES47_TABLE') ?? 'tblBqEsihZZ18JX6y',
    membresTable: env('AIRTABLE_MEMBRES_TABLE') ?? 'tblU63chqIt7Kw57c',
    intentionsTable: env('AIRTABLE_INTENTIONS_TABLE') ?? 'tblHZ2qtWWdHe9E8M',
    canauxTable: env('AIRTABLE_CANAUX_TABLE') ?? 'tblS59xhmgmTr8rgk',
  };
}

interface AirtableRecord<F> {
  id: string;
  fields: F;
}

async function fetchTable<F>(table: string, filterByFormula?: string): Promise<AirtableRecord<F>[]> {
  const c = config();
  const out: AirtableRecord<F>[] = [];
  let offset: string | undefined;
  do {
    const url = new URL(`${API}/${c.base47}/${table}`);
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

// ── Caches courts en mémoire (TTL 60 s) ───────────────────────────────
const TTL_MS = 60_000;
interface Cache<T> { at: number; data: T }
let cacheOffres: Cache<Offre[]> | null = null;
let cacheMembres: Cache<Membre[]> | null = null;
let cacheIntentions: Cache<Intention[]> | null = null;
let cacheCanaux: Cache<Canal[]> | null = null;

function fromCache<T>(c: Cache<T> | null): T | null {
  return c && Date.now() - c.at < TTL_MS ? c.data : null;
}

// ── Offres ────────────────────────────────────────────────────────────
function filterFormula(): string {
  const clauses = STATUTS_PUBLIABLES.map((s) => `{Statut}="${s}"`);
  return `OR(${clauses.join(',')})`;
}

export async function getOffresPubliables(): Promise<{ offres: Offre[]; source: 'airtable' | 'demo' }> {
  if (!hasAirtable()) return { offres: OFFRES_FIXTURES, source: 'demo' };
  const hit = fromCache(cacheOffres);
  if (hit) return { offres: hit, source: 'airtable' };
  try {
    const c = config();
    const recs = await fetchTable<Offre47Fields>(c.offres47Table, filterFormula());
    const offres = recs.map((r) => mapOffre47(r.id, r.fields));
    cacheOffres = { at: Date.now(), data: offres };
    return { offres, source: 'airtable' };
  } catch (err) {
    console.error('[airtable] lecture offres échouée, repli:', err);
    if (cacheOffres) return { offres: cacheOffres.data, source: 'airtable' };
    return { offres: OFFRES_FIXTURES, source: 'demo' };
  }
}

// ── Membres (annuaire) ────────────────────────────────────────────────
export async function getMembresVisibles(): Promise<{ membres: Membre[]; source: 'airtable' | 'demo' }> {
  if (!hasAirtable()) return { membres: MEMBRES_FIXTURES, source: 'demo' };
  const hit = fromCache(cacheMembres);
  if (hit) return { membres: hit, source: 'airtable' };
  try {
    const c = config();
    const recs = await fetchTable<Membre47Fields>(c.membresTable, '{Fiche visible sur le site}=TRUE()');
    const membres = recs
      .map((r) => mapMembre(r.id, r.fields))
      .sort((a, b) => a.nomComplet.localeCompare(b.nomComplet, 'fr'));
    cacheMembres = { at: Date.now(), data: membres };
    return { membres, source: 'airtable' };
  } catch (err) {
    console.error('[airtable] lecture membres échouée, repli:', err);
    if (cacheMembres) return { membres: cacheMembres.data, source: 'airtable' };
    return { membres: MEMBRES_FIXTURES, source: 'demo' };
  }
}

// ── Gouvernance : intentions & canaux ─────────────────────────────────
export interface Intention {
  id: string;
  objet: string;
  porteur: string;
  type: string;
  date: string;
  statut: string;
  lienSlack: string | null;
}
interface IntentionFields {
  Objet?: string; 'Porteur·se'?: string; Type?: string; Date?: string;
  Statut?: string; 'Lien fil Slack'?: string; 'Visible sur le site'?: boolean;
}

export async function getIntentionsVisibles(): Promise<Intention[]> {
  if (!hasAirtable()) return [];
  const hit = fromCache(cacheIntentions);
  if (hit) return hit;
  try {
    const c = config();
    const recs = await fetchTable<IntentionFields>(c.intentionsTable, '{Visible sur le site}=TRUE()');
    const data = recs
      .map((r) => ({
        id: r.id,
        objet: r.fields.Objet?.trim() ?? '',
        porteur: r.fields['Porteur·se']?.trim() ?? '',
        type: r.fields.Type ?? '',
        date: r.fields.Date ?? '',
        statut: r.fields.Statut ?? '',
        lienSlack: r.fields['Lien fil Slack']?.trim() || null,
      }))
      .filter((i) => i.objet)
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    cacheIntentions = { at: Date.now(), data };
    return data;
  } catch (err) {
    console.error('[airtable] lecture intentions échouée:', err);
    return fromCache(cacheIntentions) ?? [];
  }
}

export interface Canal {
  id: string;
  nom: string;
  porteur: string;
  ligne: string;
  url: string | null;
  donnees: string;
  statut: string;
  contact: string | null;
}
interface CanalFields {
  Nom?: string; Porteur?: string; 'Ligne éditoriale'?: string; 'URL du frontend'?: string;
  'Données consommées'?: string; Statut?: string; Contact?: string; 'Visible sur le site'?: boolean;
}

export async function getCanauxVisibles(): Promise<Canal[]> {
  if (!hasAirtable()) return [];
  const hit = fromCache(cacheCanaux);
  if (hit) return hit;
  try {
    const c = config();
    const recs = await fetchTable<CanalFields>(c.canauxTable, '{Visible sur le site}=TRUE()');
    const data = recs
      .map((r) => ({
        id: r.id,
        nom: r.fields.Nom?.trim() ?? '',
        porteur: r.fields.Porteur?.trim() ?? '',
        ligne: r.fields['Ligne éditoriale']?.trim() ?? '',
        url: r.fields['URL du frontend']?.trim() || null,
        donnees: r.fields['Données consommées']?.trim() ?? '',
        statut: r.fields.Statut ?? '',
        contact: r.fields.Contact?.trim() || null,
      }))
      .filter((k) => k.nom);
    cacheCanaux = { at: Date.now(), data };
    return data;
  } catch (err) {
    console.error('[airtable] lecture canaux échouée:', err);
    return fromCache(cacheCanaux) ?? [];
  }
}

// ── Écritures ─────────────────────────────────────────────────────────

async function createRecord(table: string, fields: Record<string, unknown>): Promise<string> {
  const c = config();
  const res = await fetch(`${API}/${c.base47}/${table}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${c.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields, typecast: true }),
  });
  if (!res.ok) throw new Error(`Airtable create ${res.status}: ${await res.text()}`);
  const json = (await res.json()) as { id: string };
  return json.id;
}

async function patchRecord(table: string, id: string, fields: Record<string, unknown>): Promise<void> {
  const c = config();
  const res = await fetch(`${API}/${c.base47}/${table}/${id}`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${c.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields, typecast: true }),
  });
  if (!res.ok) throw new Error(`Airtable patch ${res.status}: ${await res.text()}`);
}

function esc(v: string): string {
  return v.replace(/"/g, '\\"');
}

async function findMembreByEmail(email: string): Promise<string | null> {
  const c = config();
  const url = new URL(`${API}/${c.base47}/${c.membresTable}`);
  url.searchParams.set('filterByFormula', `LOWER({Email})="${esc(email.toLowerCase())}"`);
  url.searchParams.set('maxRecords', '1');
  const res = await fetch(url, { headers: { Authorization: `Bearer ${c.token}` } });
  if (!res.ok) throw new Error(`Airtable membres ${res.status}`);
  const json = (await res.json()) as { records: { id: string }[] };
  return json.records[0]?.id ?? null;
}

export interface MembreInput {
  prenom: string;
  nom: string;
  email: string;
  metier?: string;
  reseaux?: string[];
  causes?: string[];
  postures?: string[];
  /** nom de champ Airtable des sous-catégories → valeurs */
  competences?: Record<string, string[]>;
  categories?: string[];
  pratiques?: string[];
  raison?: string;
  ingredients?: string;
  references?: string;
  ficheVisible?: boolean;
  emailVisible?: boolean;
  intentionFaite?: boolean;
}

/**
 * Upsert d'un membre par email : la fiche est créée si elle n'existe pas,
 * sinon les champs fournis (non vides) mettent à jour l'existante : le
 * formulaire sert aussi d'édition de sa propre fiche, sans compte.
 * Renvoie l'id du membre, ou null en mode démo (pas de token).
 */
export async function upsertMembre(m: MembreInput): Promise<string | null> {
  if (!hasAirtable()) {
    console.info('[demo] upsertMembre', m.email);
    return null;
  }
  const c = config();

  const fields: Record<string, unknown> = {};
  const setIf = (key: string, val: unknown) => {
    if (val === undefined || val === null) return;
    if (typeof val === 'string' && !val.trim()) return;
    if (Array.isArray(val) && !val.length) return;
    fields[key] = val;
  };
  setIf('Prénom', m.prenom);
  setIf('Nom', m.nom);
  setIf('Métier', m.metier);
  setIf('Réseaux', m.reseaux);
  setIf('Causes', m.causes);
  setIf('Postures', m.postures);
  setIf('Compétences — catégories', m.categories);
  for (const [champ, valeurs] of Object.entries(m.competences ?? {})) {
    setIf(champ, valeurs);
  }
  setIf('Pratiques & outils', m.pratiques);
  setIf("Ma raison d'être", m.raison);
  setIf('Mes ingrédients', m.ingredients);
  setIf('Références phares', m.references);
  if (m.ficheVisible !== undefined) fields['Fiche visible sur le site'] = m.ficheVisible;
  if (m.emailVisible !== undefined) fields['Email visible'] = m.emailVisible;
  if (m.intentionFaite) fields["Partage d'intention fait"] = true;

  const existing = await findMembreByEmail(m.email);
  if (existing) {
    await patchRecord(c.membresTable, existing, fields);
    cacheMembres = null;
    return existing;
  }

  fields['Email'] = m.email;
  fields['RGPD'] = true;
  fields['RGPD — date'] = new Date().toISOString().slice(0, 10);
  fields['Statut de validation'] = STATUT_MEMBRE_DEFAUT;
  const id = await createRecord(c.membresTable, fields);
  cacheMembres = null;
  return id;
}

/**
 * Crée une offre en PUBLICATION DIRECTE dans « Offres 47 » (gouvernance :
 * personne ne valide l'entrée au catalogue ; la modération se fait a
 * posteriori, notification Airtable à chaque dépôt). Renvoie l'id, ou null en démo.
 */
export async function createOffrePubliee(fields: Record<string, unknown>): Promise<string | null> {
  if (!hasAirtable()) {
    console.info('[demo] createOffrePubliee', fields['Titre']);
    return null;
  }
  const c = config();
  const id = await createRecord(c.offres47Table, { ...fields, Statut: STATUT_PUBLIE });
  cacheOffres = null;
  return id;
}
