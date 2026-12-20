/**
 * Lectures et écritures du Vivier : SERVEUR UNIQUEMENT.
 *
 * Visibilité : deux cases, et seulement elles.
 *   - une fiche sort si « Fiche visible sur le site » est coché ;
 *   - une offre sort si « Visible » est coché.
 * Publication directe : une offre déposée reçoit `Visible` aussitôt, personne ne valide.
 */
import { lister, lire, lireParIds, creer, modifier, hasAirtable, echapper, type Rec } from './airtable';
import { lireAmi, versPublic, poserSlugs, slugifier, type Ami, type AmiPrive } from './amis';
import { lireOffre, prestataireId, type Offre, type OffrePrivee } from './offres';
import { genererCle, estCle, memeCle } from './cle';
import { magasin } from './magasin';

export type Source = 'airtable' | 'demo';

const TTL_MS = 60_000;
interface Cache<T> { at: number; data: T }
const frais = <T>(c: Cache<T> | null): T | null => (c && Date.now() - c.at < TTL_MS ? c.data : null);

// ── Le Vivier : fiches visibles + offres visibles, croisées ───────────
export interface Vivier {
  amis: Ami[];
  offres: Offre[];
  portes: Porte[];
  source: Source;
  /** date de création de la fiche affichée la plus récente (ISO), si connue */
  derniereCreation: string | null;
}
let cacheVivier: Cache<Vivier> | null = null;

// ── État de la lecture, pour /coulisses ───────────────────────────────
let enPanne = false;
let copieDu: number | null = null;
/** `luLe` : heure de la dernière lecture réussie de la base ; `enPanne` : la base ne répond pas, on sert la dernière copie. */
export function etatVivier(): { luLe: number | null; enPanne: boolean } {
  return { luLe: enPanne ? copieDu : (cacheVivier?.at ?? null), enPanne };
}

// Dernière copie connue, gardée hors de la fonction : sert si la base ne répond pas à froid.
// Elle ne contient que ce qui est déjà public (fiches et offres affichées).
let copieEcriteLe = 0;
async function garderCopie(data: Vivier): Promise<void> {
  if (!hasAirtable() || Date.now() - copieEcriteLe < 600_000) return;
  copieEcriteLe = Date.now();
  try {
    await magasin('cache')?.ecrire('vivier', JSON.stringify({ at: Date.now(), data }));
  } catch (err) {
    console.warn('[vivier] copie de secours non écrite :', String(err).slice(0, 160));
  }
}
async function lireCopie(): Promise<Cache<Vivier> | null> {
  try {
    const brut = await magasin('cache')?.lire('vivier');
    return brut ? (JSON.parse(brut) as Cache<Vivier>) : null;
  } catch {
    return null;
  }
}

export function oublierVivier(): void {
  cacheVivier = null;
}

export async function getVivier(): Promise<Vivier> {
  const hit = frais(cacheVivier);
  if (hit) return hit;
  try {
    const [recAmis, recOffres, portes] = await Promise.all([
      lister('amis'),
      lister('offres', { formule: '{Visible}=TRUE()', filtre: (r) => r.fields['Visible'] === true }),
      getPortesVisibles(),
    ]);
    const tous = recAmis.map(lireAmi);
    poserSlugs(tous);
    const porteParId = new Map(portes.map((p) => [p.id, p]));
    for (const a of tous) {
      a.portes = a.portesIds.flatMap((id) => {
        const p = porteParId.get(id);
        return p ? [{ slug: p.slug, nom: p.nom }] : [];
      });
    }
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

    const derniereCreation = tous.filter((a) => a.visible).map((a) => a.creeLe).filter(Boolean).sort().pop() ?? null;
    const data: Vivier = { amis, offres, portes, source: hasAirtable() ? 'airtable' : 'demo', derniereCreation };
    cacheVivier = { at: Date.now(), data };
    enPanne = false;
    void garderCopie(data);
    return data;
  } catch (err) {
    console.error('[vivier] lecture échouée, repli sur le dernier état connu :', err);
    enPanne = true;
    const copie = cacheVivier ?? (await lireCopie());
    copieDu = copie?.at ?? null;
    if (copie) return copie.data;
    return { amis: [], offres: [], portes: [], source: hasAirtable() ? 'airtable' : 'demo', derniereCreation: null };
  }
}

// ── Gouvernance : intentions et portes d'entrée ─────────────────────────────────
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

/** Une porte d'entrée : un site partenaire qui reprend des offres (table « Canaux »). */
export interface Porte {
  id: string;
  /** adresse de la page : /portes/<slug> */
  slug: string;
  nom: string;
  porteur: string;
  ligne: string;
  url: string | null;
  donnees: string;
  statut: string;
  contact: string | null;
}
let cachePortes: Cache<Porte[]> | null = null;
const ORDRE_STATUT = ['Actif', 'En projet'];
const rang = (statut: string) => {
  const i = ORDRE_STATUT.indexOf(statut);
  return i === -1 ? ORDRE_STATUT.length : i;
};

/** Les portes cochées « Visible sur le site », hors portes fermées : actives d'abord, puis en projet. */
export async function getPortesVisibles(): Promise<Porte[]> {
  const hit = frais(cachePortes);
  if (hit) return hit;
  try {
    const recs = await lister('canaux', visibleSurLeSite);
    const data = recs
      .map((r) => ({
        id: r.id,
        slug: slugifier(str(r.fields['Nom'])) || r.id.toLowerCase(),
        nom: str(r.fields['Nom']),
        porteur: str(r.fields['Porteur']),
        ligne: str(r.fields['Ligne éditoriale']),
        url: str(r.fields['URL du frontend']) || null,
        donnees: str(r.fields['Données consommées']),
        statut: str(r.fields['Statut']),
        contact: str(r.fields['Contact']) || null,
      }))
      .filter((p) => p.nom && p.statut !== 'Fermé')
      .sort((a, b) => rang(a.statut) - rang(b.statut) || a.nom.localeCompare(b.nom, 'fr'));
    cachePortes = { at: Date.now(), data };
    return data;
  } catch (err) {
    console.error('[vivier] lecture des portes échouée :', err);
    return cachePortes?.data ?? [];
  }
}

// ── Écritures ─────────────────────────────────────────────────────────
// Règle : une fiche, un e-mail, une clé. Création libre si l'e-mail est inconnu ;
// toute modification passe par la clé personnelle. Rien n'est jamais supprimé.

export async function trouverAmiParEmail(email: string): Promise<AmiPrive | null> {
  const e = email.trim().toLowerCase();
  if (!e) return null;
  const recs = await lister('amis', {
    formule: `LOWER({Email})="${echapper(e)}"`,
    filtre: (r) => str(r.fields['Email']).toLowerCase() === e,
  });
  return recs[0] ? lireAmi(recs[0]) : null;
}

/** La fiche qui porte cette clé, lue à l'instant dans la base (jamais depuis le cache). */
export async function trouverAmiParCle(cle: unknown): Promise<AmiPrive | null> {
  if (!estCle(cle)) return null;
  const recs = await lister('amis', {
    formule: `{Clé de modification}="${cle}"`,
    filtre: (r) => memeCle(str(r.fields['Clé de modification']), cle),
  });
  return recs[0] ? lireAmi(recs[0]) : null;
}

export interface FicheInput {
  prenom: string;
  nom: string;
  email: string;
  metier: string;
  langues: string[];
  lieux: string[];
  reseaux: string[];
  causes: string[];
  postures: string[];
  categories: string[];
  /** nom du champ Airtable des sous-catégories → valeurs (toutes les catégories y figurent) */
  competences: Record<string, string[]>;
  pratiques: string[];
  /** ids de la table Canaux */
  portes: string[];
  raison: string;
  ingredients: string;
  references: string;
  ficheVisible: boolean;
  emailVisible: boolean;
  intentionFaite: boolean;
}

function champsFiche(m: FicheInput): Record<string, unknown> {
  return {
    'Prénom': m.prenom,
    Nom: m.nom,
    'Métier': m.metier,
    Langues: m.langues,
    "Où j'interviens": m.lieux,
    'Réseaux': m.reseaux,
    Causes: m.causes,
    Postures: m.postures,
    'Compétences — catégories': m.categories,
    ...m.competences,
    'Pratiques & outils': m.pratiques,
    "Portes d'entrée": m.portes,
    "Ma raison d'être": m.raison,
    'Mes ingrédients': m.ingredients,
    'Références phares': m.references,
    'Fiche visible sur le site': m.ficheVisible,
    'Email visible': m.emailVisible,
    "Partage d'intention fait": m.intentionFaite,
  };
}
const renseigne = (v: unknown) => !(v === '' || v === false || (Array.isArray(v) && v.length === 0));

/** Crée la fiche et sa clé. À n'appeler que si l'e-mail est inconnu. */
export async function creerFiche(m: FicheInput): Promise<AmiPrive> {
  const fields = Object.fromEntries(Object.entries(champsFiche(m)).filter(([, v]) => renseigne(v)));
  const maintenant = new Date().toISOString();
  const rec = await creer('amis', {
    ...fields,
    Email: m.email,
    RGPD: true,
    'RGPD — date': maintenant.slice(0, 10),
    'Clé de modification': genererCle(),
    'Clé demandée le': maintenant,
  });
  oublierVivier();
  return lireAmi(rec);
}

/** Met la fiche à jour : un champ vidé efface la valeur en base. L'e-mail ne change pas. */
export async function majFiche(ami: AmiPrive, m: FicheInput): Promise<void> {
  const fields = Object.fromEntries(
    Object.entries(champsFiche(m)).map(([k, v]) => [k, v === '' ? null : v]),
  );
  await modifier('amis', ami.id, fields);
  oublierVivier();
}

const DIX_MINUTES = 10 * 60_000;
/** Vrai si un lien est parti pour cette fiche il y a moins de 10 minutes. */
export function demandeRecente(ami: AmiPrive): boolean {
  const t = Date.parse(ami.cleDemandeeLe);
  return Number.isFinite(t) && Date.now() - t < DIX_MINUTES;
}

/**
 * Prépare l'envoi du lien : pose la clé si la fiche n'en a pas (fiches d'avant la v4),
 * ou la remplace si `regenerer` (l'ancienne cesse de fonctionner), et note l'heure.
 */
export async function preparerLien(ami: AmiPrive, regenerer = false): Promise<string> {
  const cle = !ami.cle || regenerer ? genererCle() : ami.cle;
  await modifier('amis', ami.id, {
    ...(cle !== ami.cle ? { 'Clé de modification': cle } : {}),
    'Clé demandée le': new Date().toISOString(),
  });
  return cle;
}

/** Retire la fiche du Vivier : la fiche et toutes ses offres cessent d'être affichées. Rien n'est supprimé. */
export async function retirerFiche(ami: AmiPrive): Promise<void> {
  await modifier('amis', ami.id, { 'Fiche visible sur le site': false });
  for (const o of await offresDe(ami)) {
    if (o.visible) await modifier('offres', o.id, { Visible: false });
  }
  oublierVivier();
}

export async function remettreFiche(ami: AmiPrive): Promise<void> {
  await modifier('amis', ami.id, { 'Fiche visible sur le site': true });
  oublierVivier();
}

// ── Les offres d'une personne ─────────────────────────────────────────
function versOffrePrivee(rec: Rec, ami: AmiPrive): OffrePrivee {
  return { ...lireOffre(rec, ami), visible: rec.fields['Visible'] === true };
}

/** Toutes les offres rattachées à la fiche, affichées ou non. */
export async function offresDe(ami: AmiPrive): Promise<OffrePrivee[]> {
  const recs = await lireParIds('offres', ami.offresIds);
  return recs
    .filter((r) => prestataireId(r) === ami.id)
    .map((r) => versOffrePrivee(r, ami))
    .sort((a, b) => a.titre.localeCompare(b.titre, 'fr'));
}

/** L'offre, seulement si elle appartient à cette fiche. */
export async function offreDe(ami: AmiPrive, id: string): Promise<OffrePrivee | null> {
  const rec = await lire('offres', id);
  if (!rec || prestataireId(rec) !== ami.id) return null;
  return versOffrePrivee(rec, ami);
}

/** Publication directe : l'offre est visible aussitôt, personne ne valide. */
export async function creerOffre(ami: AmiPrive, fields: Record<string, unknown>): Promise<OffrePrivee> {
  const propres = Object.fromEntries(Object.entries(fields).filter(([, v]) => renseigne(v)));
  const rec = await creer('offres', { ...propres, Prestataire: [ami.id], Visible: true });
  oublierVivier();
  return versOffrePrivee(rec, ami);
}

/** Met l'offre à jour : un champ vidé efface la valeur. Renvoie false si l'offre n'est pas à cette personne. */
export async function majOffre(ami: AmiPrive, id: string, fields: Record<string, unknown>): Promise<boolean> {
  if (!(await offreDe(ami, id))) return false;
  await modifier('offres', id, Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, v === '' ? null : v])));
  oublierVivier();
  return true;
}

export async function afficherOffre(ami: AmiPrive, id: string, visible: boolean): Promise<boolean> {
  if (!(await offreDe(ami, id))) return false;
  await modifier('offres', id, { Visible: visible });
  oublierVivier();
  return true;
}
