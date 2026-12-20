/**
 * Accès bas niveau à la base Airtable du Vivier : SERVEUR UNIQUEMENT.
 * Le token est lu en variable d'environnement et n'atteint jamais le navigateur.
 *
 * Sans token : mode démo. Les mêmes fonctions travaillent sur un jeu de fiches
 * d'exemple gardé en mémoire (lecture ET écriture), pour dérouler les parcours
 * en local sans toucher à la vraie base.
 */
import { env } from './env';
import { DEMO } from './fixtures';

export type TableKey = 'amis' | 'offres' | 'intentions' | 'canaux' | 'relecteurs';

export interface Rec {
  id: string;
  createdTime?: string;
  fields: Record<string, unknown>;
}

const API = 'https://api.airtable.com/v0';
const BASE_DEFAUT = 'appjrK77qMEmaqHZm';
const TABLES: Record<TableKey, { variable: string; defaut: string }> = {
  amis: { variable: 'AIRTABLE_MEMBRES_TABLE', defaut: 'tblU63chqIt7Kw57c' },
  offres: { variable: 'AIRTABLE_OFFRES47_TABLE', defaut: 'tblBqEsihZZ18JX6y' },
  intentions: { variable: 'AIRTABLE_INTENTIONS_TABLE', defaut: 'tblHZ2qtWWdHe9E8M' },
  canaux: { variable: 'AIRTABLE_CANAUX_TABLE', defaut: 'tblS59xhmgmTr8rgk' },
  relecteurs: { variable: 'AIRTABLE_RELECTEURS_TABLE', defaut: 'tblWc63o8dMJTDqRU' },
};

export function hasAirtable(): boolean {
  return Boolean(env('AIRTABLE_TOKEN'));
}
export function baseId(): string {
  return env('AIRTABLE_47_BASE') ?? BASE_DEFAUT;
}
export function tableId(t: TableKey): string {
  return env(TABLES[t].variable) ?? TABLES[t].defaut;
}
/** Adresse de l'enregistrement dans l'interface Airtable (pour les mainteneurs). */
export function lienAirtable(t: TableKey, id: string): string {
  return `https://airtable.com/${baseId()}/${tableId(t)}/${id}`;
}

export function estIdRec(v: unknown): v is string {
  return typeof v === 'string' && /^rec[A-Za-z0-9]{8,20}$/.test(v);
}
/** Échappe une valeur placée entre guillemets doubles dans une formule Airtable. */
export function echapper(v: string): string {
  return v.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}

// ── Airtable réel ─────────────────────────────────────────────────────
async function appel<T>(chemin: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API}/${baseId()}/${chemin}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${env('AIRTABLE_TOKEN') ?? ''}`,
      ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
    },
  });
  if (!res.ok) {
    const corps = await res.text().catch(() => '');
    throw new Error(`Airtable ${res.status} ${init?.method ?? 'GET'} ${chemin.split('?')[0]} ${corps.slice(0, 300)}`);
  }
  return (await res.json()) as T;
}

// ── Mode démo : tables en mémoire ─────────────────────────────────────
type Demo = Record<TableKey, Rec[]>;
function demo(): Demo {
  const g = globalThis as unknown as { __vivierDemo?: Demo };
  if (!g.__vivierDemo) g.__vivierDemo = JSON.parse(JSON.stringify(DEMO)) as Demo;
  return g.__vivierDemo;
}
const vide = (v: unknown) =>
  v === null || v === undefined || v === '' || v === false || (Array.isArray(v) && v.length === 0);
function poser(rec: Rec, fields: Record<string, unknown>): void {
  for (const [k, v] of Object.entries(fields)) {
    if (vide(v)) delete rec.fields[k];
    else rec.fields[k] = v;
  }
  rec.fields['Dernière mise à jour'] = new Date().toISOString();
}
function idDemo(): string {
  const abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let s = 'recDemo';
  for (let i = 0; i < 10; i++) s += abc[Math.floor(Math.random() * abc.length)];
  return s;
}
const copie = <T>(v: T): T => JSON.parse(JSON.stringify(v)) as T;

// ── API commune ───────────────────────────────────────────────────────
export interface Critere {
  /** Formule Airtable (ignorée en démo). */
  formule?: string;
  /** Même critère en JavaScript : toujours appliqué, en démo comme en réel. */
  filtre?: (r: Rec) => boolean;
}

export async function lister(t: TableKey, c: Critere = {}): Promise<Rec[]> {
  let recs: Rec[];
  if (!hasAirtable()) {
    recs = copie(demo()[t]);
  } else {
    recs = [];
    let offset: string | undefined;
    do {
      const q = new URLSearchParams({ pageSize: '100' });
      if (c.formule) q.set('filterByFormula', c.formule);
      if (offset) q.set('offset', offset);
      const json = await appel<{ records: Rec[]; offset?: string }>(`${tableId(t)}?${q}`);
      recs.push(...json.records);
      offset = json.offset;
    } while (offset);
  }
  return c.filtre ? recs.filter(c.filtre) : recs;
}

export async function lire(t: TableKey, id: string): Promise<Rec | null> {
  if (!estIdRec(id)) return null;
  if (!hasAirtable()) {
    const r = demo()[t].find((x) => x.id === id);
    return r ? copie(r) : null;
  }
  try {
    return await appel<Rec>(`${tableId(t)}/${id}`);
  } catch (err) {
    if (String(err).includes('Airtable 404')) return null;
    throw err;
  }
}

export async function lireParIds(t: TableKey, ids: string[]): Promise<Rec[]> {
  const propres = [...new Set(ids.filter(estIdRec))];
  if (!propres.length) return [];
  const formule = `OR(${propres.map((i) => `RECORD_ID()="${i}"`).join(',')})`;
  return lister(t, { formule, filtre: (r) => propres.includes(r.id) });
}

export async function creer(t: TableKey, fields: Record<string, unknown>): Promise<Rec> {
  if (!hasAirtable()) {
    const rec: Rec = { id: idDemo(), createdTime: new Date().toISOString(), fields: {} };
    poser(rec, fields);
    demo()[t].push(rec);
    // Liens réciproques (Airtable les tient seul) : offre → fiche.
    if (t === 'offres') {
      const p = fields['Prestataire'];
      const amiId = Array.isArray(p) ? p[0] : null;
      const ami = demo().amis.find((a) => a.id === amiId);
      if (ami) ami.fields['Offres'] = [...((ami.fields['Offres'] as string[]) ?? []), rec.id];
    }
    return copie(rec);
  }
  return appel<Rec>(tableId(t), { method: 'POST', body: JSON.stringify({ fields, typecast: true }) });
}

export async function modifier(t: TableKey, id: string, fields: Record<string, unknown>): Promise<Rec> {
  if (!estIdRec(id)) throw new Error('identifiant invalide');
  if (!hasAirtable()) {
    const rec = demo()[t].find((x) => x.id === id);
    if (!rec) throw new Error('enregistrement introuvable');
    poser(rec, fields);
    return copie(rec);
  }
  return appel<Rec>(`${tableId(t)}/${id}`, { method: 'PATCH', body: JSON.stringify({ fields, typecast: true }) });
}

/**
 * Pose un portrait dans le champ « Photo » d'une fiche (il remplace le précédent).
 * `base64` : le fichier encodé. En démo, l'image reste en mémoire.
 */
export async function poserPhoto(id: string, fichier: { nom: string; type: string; base64: string }): Promise<void> {
  if (!estIdRec(id)) throw new Error('identifiant invalide');
  if (!hasAirtable()) {
    const rec = demo().amis.find((x) => x.id === id);
    if (!rec) throw new Error('enregistrement introuvable');
    poser(rec, { Photo: [{ id: 'attDemo' + Date.now().toString(36), type: fichier.type, url: `data:${fichier.type};base64,${fichier.base64}` }] });
    return;
  }
  const token = env('AIRTABLE_TOKEN');
  const res = await fetch(`https://content.airtable.com/v0/${baseId()}/${id}/Photo/uploadAttachment`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ contentType: fichier.type, file: fichier.base64, filename: fichier.nom }),
  });
  if (!res.ok) throw new Error(`Airtable ${res.status} uploadAttachment ${(await res.text().catch(() => '')).slice(0, 200)}`);
  // L'envoi ajoute la pièce à la suite : on ne garde que la nouvelle, pour qu'elle soit la première.
  const json = (await res.json()) as { fields?: Record<string, unknown> };
  const liste = Object.values(json.fields ?? {}).find(Array.isArray) as { id: string }[] | undefined;
  const derniere = liste?.[liste.length - 1];
  if (derniere && liste && liste.length > 1) {
    await appel<Rec>(`${tableId('amis')}/${id}`, { method: 'PATCH', body: JSON.stringify({ fields: { Photo: [{ id: derniere.id }] } }) });
  }
}
