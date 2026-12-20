/**
 * Lectures et écritures du Vivier : SERVEUR UNIQUEMENT.
 *
 * Visibilité : deux cases, et seulement elles.
 *   - une fiche sort si « Fiche visible sur le site » est coché ;
 *   - une offre sort si « Visible » est coché.
 * Publication directe : une offre déposée reçoit `Visible` aussitôt, personne ne valide.
 */
import { lister, creer, modifier, hasAirtable, echapper, type Rec } from './airtable';
import { lireAmi, versPublic, poserSlugs, type Ami, type AmiPrive } from './amis';
import { lireOffre, prestataireId, type Offre } from './offres';

export type Source = 'airtable' | 'demo';

const TTL_MS = 60_000;
interface Cache<T> { at: number; data: T }
const frais = <T>(c: Cache<T> | null): T | null => (c && Date.now() - c.at < TTL_MS ? c.data : null);

// ── Le Vivier : fiches visibles + offres visibles, croisées ───────────
export interface Vivier {
  amis: Ami[];
  offres: Offre[];
  source: Source;
}
let cacheVivier: Cache<Vivier> | null = null;

export function oublierVivier(): void {
  cacheVivier = null;
}

export async function getVivier(): Promise<Vivier> {
  const hit = frais(cacheVivier);
  if (hit) return hit;
  try {
    const [recAmis, recOffres] = await Promise.all([
      lister('amis'),
      lister('offres', { formule: '{Visible}=TRUE()', filtre: (r) => r.fields['Visible'] === true }),
    ]);
    const tous = recAmis.map(lireAmi);
    poserSlugs(tous);
    const parId = new Map(tous.map((a) => [a.id, a]));

    const offres = recOffres
      .map((r) => lireOffre(r, parId.get(prestataireId(r) ?? '')))
      .sort((a, b) => a.titre.localeCompare(b.titre, 'fr'));
    for (const r of recOffres) {
      const a = parId.get(prestataireId(r) ?? '');
      if (a) a.nbOffres += 1;
    }
    const amis = tous
      .filter((a) => a.visible)
      .map(versPublic)
      .sort((a, b) => a.nomComplet.localeCompare(b.nomComplet, 'fr'));

    const data: Vivier = { amis, offres, source: hasAirtable() ? 'airtable' : 'demo' };
    cacheVivier = { at: Date.now(), data };
    return data;
  } catch (err) {
    console.error('[vivier] lecture échouée, repli sur le dernier état connu :', err);
    if (cacheVivier) return cacheVivier.data;
    return { amis: [], offres: [], source: hasAirtable() ? 'airtable' : 'demo' };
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
  notes: string;
}
let cacheIntentions: Cache<Intention[]> | null = null;
const str = (v: unknown): string => (typeof v === 'string' ? v.trim() : '');
const visibleSurLeSite = {
  formule: '{Visible sur le site}=TRUE()',
  filtre: (r: Rec) => r.fields['Visible sur le site'] === true,
};

export async function getIntentionsVisibles(): Promise<Intention[]> {
  const hit = frais(cacheIntentions);
  if (hit) return hit;
  try {
    const recs = await lister('intentions', visibleSurLeSite);
    const data = recs
      .map((r) => ({
        id: r.id,
        objet: str(r.fields['Objet']),
        porteur: str(r.fields['Porteur·se']),
        type: str(r.fields['Type']),
        date: str(r.fields['Date']),
        statut: str(r.fields['Statut']),
        lienSlack: str(r.fields['Lien fil Slack']) || null,
        notes: str(r.fields['Notes']),
      }))
      .filter((i) => i.objet)
      .sort((a, b) => b.date.localeCompare(a.date));
    cacheIntentions = { at: Date.now(), data };
    return data;
  } catch (err) {
    console.error('[vivier] lecture intentions échouée :', err);
    return cacheIntentions?.data ?? [];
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
let cacheCanaux: Cache<Canal[]> | null = null;

export async function getCanauxVisibles(): Promise<Canal[]> {
  const hit = frais(cacheCanaux);
  if (hit) return hit;
  try {
    const recs = await lister('canaux', visibleSurLeSite);
    const data = recs
      .map((r) => ({
        id: r.id,
        nom: str(r.fields['Nom']),
        porteur: str(r.fields['Porteur']),
        ligne: str(r.fields['Ligne éditoriale']),
        url: str(r.fields['URL du frontend']) || null,
        donnees: str(r.fields['Données consommées']),
        statut: str(r.fields['Statut']),
        contact: str(r.fields['Contact']) || null,
      }))
      .filter((k) => k.nom);
    cacheCanaux = { at: Date.now(), data };
    return data;
  } catch (err) {
    console.error('[vivier] lecture canaux échouée :', err);
    return cacheCanaux?.data ?? [];
  }
}

// ── Écritures ─────────────────────────────────────────────────────────
export async function trouverAmiParEmail(email: string): Promise<AmiPrive | null> {
  const e = email.trim().toLowerCase();
  if (!e) return null;
  const recs = await lister('amis', {
    formule: `LOWER({Email})="${echapper(e)}"`,
    filtre: (r) => str(r.fields['Email']).toLowerCase() === e,
  });
  return recs[0] ? lireAmi(recs[0]) : null;
}

export interface FicheInput {
  prenom: string;
  nom: string;
  email: string;
  metier: string;
  reseaux: string[];
  causes: string[];
  postures: string[];
  categories: string[];
  /** nom du champ Airtable des sous-catégories → valeurs */
  competences: Record<string, string[]>;
  pratiques: string[];
  raison: string;
  ingredients: string;
  references: string;
  ficheVisible: boolean;
  emailVisible: boolean;
  intentionFaite: boolean;
}

/**
 * Crée la fiche si l'e-mail est inconnu ; sinon complète la fiche existante avec
 * les champs renseignés (comportement de la v3, remplacé au lot 2 par le lien personnel).
 */
export async function enregistrerFiche(m: FicheInput): Promise<string> {
  const fields: Record<string, unknown> = {};
  const setIf = (key: string, val: unknown) => {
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
  for (const [champ, valeurs] of Object.entries(m.competences)) setIf(champ, valeurs);
  setIf('Pratiques & outils', m.pratiques);
  setIf("Ma raison d'être", m.raison);
  setIf('Mes ingrédients', m.ingredients);
  setIf('Références phares', m.references);
  fields['Fiche visible sur le site'] = m.ficheVisible;
  fields['Email visible'] = m.emailVisible;
  if (m.intentionFaite) fields["Partage d'intention fait"] = true;

  const existante = await trouverAmiParEmail(m.email);
  if (existante) {
    await modifier('amis', existante.id, fields);
    oublierVivier();
    return existante.id;
  }
  fields['Email'] = m.email;
  fields['RGPD'] = true;
  fields['RGPD — date'] = new Date().toISOString().slice(0, 10);
  const rec = await creer('amis', fields);
  oublierVivier();
  return rec.id;
}

/** Publication directe : l'offre est visible aussitôt. */
export async function creerOffre(fields: Record<string, unknown>, amiId: string): Promise<string> {
  const rec = await creer('offres', { ...fields, Prestataire: [amiId], Visible: true });
  oublierVivier();
  return rec.id;
}
