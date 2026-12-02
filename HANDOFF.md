# HANDOFF — Le 47 en Mouvement

Ce document liste **tout ce qui reste à faire côté humain** pour passer du mode
démonstration au site branché sur Airtable et déployé sur Netlify. Le code, lui,
est prêt : il bascule automatiquement sur Airtable dès que le token existe.

---

## 1. Les deux bases Airtable

Le catalogue lit **deux bases via l'API** et les fusionne (pas de table synchronisée —
indisponible sur le plan Free) :

**Base « Le 47 »** (créée le 28/07/2026) : **`appjrK77qMEmaqHZm`** — offres natives + membres

| Table | ID | Usage par le site |
|---|---|---|
| Offres 47 | `tblBqEsihZZ18JX6y` | lecture (offres natives) + écriture (dépôt en Brouillon) |
| Membres 47 | `tblU63chqIt7Kw57c` | lecture (recherche par email) + écriture (fiche membre) |

**Base « Catalogue ADNV »** : **`appoHZO80JTvS9apL`** — offres ADNV (lecture seule)

| Table | ID | Usage par le site |
|---|---|---|
| Offres | `tblBb7YDZsP58og1z` | lecture seule → fusionnée au catalogue (Réseau = ADNV, Famille déduite du Format/Marché) |

> Les offres ADNV sont filtrées sur `Statut ∈ {⏸ En prod, ✅ Validée}`, exactement comme
> les offres 47. **Rien à brancher côté Airtable** : il suffit que le token (étape 2)
> ait accès en lecture à cette base. Ces IDs sont déjà les valeurs par défaut du code.

### 1.b — Champs attendus dans « Offres 47 » (noms EXACTS)

**Offres 47** — `Titre` (primaire), `Sous-titre`, `Prestataire` (lien → Membres 47),
`Métier`, `Réseau` (singleSelect), `Famille` (singleSelect), `Format`, `Publics` (multi),
`Prix fixe (€)`, `Prix plancher (€)`, `Prix plafond (€)`, `Note tarifaire`,
`Description`, `Bénéfices`, `Visuel` (url), `Page détail` (url), `Statut` (singleSelect).

- `Réseau` (choix) : `ADNV`, `Ludofablab`, `Iroco`, `Officience`, `Indépendant·e du 47`, `Autre collectif`
- `Famille` (choix) : `Formation & Facilitation`, `Conseil & Stratégie`, `Création & Contenu`, `Art & Musique`, `Tech & Web`, `Bien-être & Soin`, `Événementiel`
- `Publics` (choix) : `Entreprises`, `Équipes`, `Associations`, `Collectivités`, `Particuliers`, `Membres du 47`
- `Statut` (choix) : publiables → `⏸ En prod`, `✅ Validée` ; internes → `📋 Brouillon`, `✏️ En rédaction`, `🔍 En révision`

**Membres 47** — `Nom`, `Email`, `Réseau`, `Métier`, `Statut de validation`
(choix : `À accueillir`, `En qualification`, `Validé`, `En pause`).

> **Astuce affichage** : pour que le nom du prestataire apparaisse sur les cartes des
> offres natives, ajoute dans « Offres 47 » un champ **lookup** nommé `Prestataire (nom)`
> qui remonte le `Nom` du membre lié. Le site l'utilise s'il existe (sinon il affiche
> le Métier). Facultatif — le catalogue fonctionne sans.

> **RGPD** : le schéma Membres 47 n'a pas de champ de consentement. Le consentement est
> obligatoire côté formulaire (rien n'est écrit sans la case cochée). Si tu veux le
> tracer, ajoute un champ `RGPD` (checkbox) + `RGPD — date` : dis-le, on l'écrira.

---

## 2. Personal Access Token Airtable

Créer un PAT (Personal Access Token) avec accès aux **deux** bases :
- **base « Le 47 »** (`appjrK77qMEmaqHZm`) : `records:read` + `records:write`
- **base Catalogue ADNV** (`appoHZO80JTvS9apL`) : `records:read`

> Dans l'écran de création du PAT (airtable.com/create/tokens) : scopes
> `data.records:read` + `data.records:write`, puis **Access → Add a base** deux fois
> pour ajouter les deux bases. Un seul token, deux bases.

---

## 3. Variables d'environnement Netlify

`Site settings → Environment variables` (ou CLI ci-dessous) :

En pratique, seul **`AIRTABLE_TOKEN`** est indispensable : les IDs des bases/tables
ont déjà les bonnes valeurs par défaut dans le code. Pose-le (les autres sont optionnels,
utiles seulement si un ID change un jour) :

```bash
netlify env:set AIRTABLE_TOKEN "pat_xxx"
# Optionnels (déjà en dur par défaut — à ne poser que pour surcharger) :
netlify env:set AIRTABLE_47_BASE "appjrK77qMEmaqHZm"
netlify env:set AIRTABLE_OFFRES47_TABLE "tblBqEsihZZ18JX6y"
netlify env:set AIRTABLE_MEMBRES_TABLE "tblU63chqIt7Kw57c"
netlify env:set AIRTABLE_ADNV_BASE "appoHZO80JTvS9apL"
netlify env:set AIRTABLE_ADNV_OFFRES_TABLE "tblBb7YDZsP58og1z"
```

Redéployer après. Le site bascule seul de « démo » à « Airtable ».

---

## 4. GitHub + Netlify

1. Créer le repo GitHub, y pousser ce dossier (`node_modules`, `.env`, `dist` sont ignorés).
2. Netlify → **Add new site → Import from GitHub** → ce repo.
   Build command `npm run build`, publish `dist` (déjà dans `netlify.toml`).
3. Renseigner les variables d'env (étape 3), déclencher un deploy.
4. Vérifier le domaine cible **`le-47-en-mouvement.netlify.app`** (Site settings → Domain).

---

## 5. Deux automatisations Airtable (notifications)

- **Nouvelle fiche Membres 47** (`Statut de validation = À accueillir`) → email au référent.
- **Nouvelle Offre 47** (`Statut = 📋 Brouillon`) → email à l'Admin pour relecture/publication.

---

## 6. Vérifications post-branchement

- [ ] Déposer une offre de test via `/proposer` → elle apparaît en **Brouillon** dans Offres 47, **invisible** au catalogue.
- [ ] Passer cette offre en `✅ Validée` → elle apparaît au catalogue sous ~60 s (cache).
- [ ] Se présenter via `/rejoindre` → une fiche « À accueillir » est créée dans Membres 47 ; un 2ᵉ envoi avec le même email **ne crée pas de doublon**.
- [ ] Les offres de la base **Catalogue ADNV** (statut publiable) apparaissent au catalogue avec le badge réseau **ADNV** — preuve que le token lit bien la 2ᵉ base.

---

## 02/12/2026 : pivot « Le Vivier » (v2)

Suite aux retours de Duc (Slack, 09/09), au CDC de Corinne & Valérie et au choix du
nom par Corinne : le site vitrine « Le 47 en Mouvement » devient **Le Vivier**,
catalogue brut + canaux. Détail de l'architecture et du reste-à-faire : voir README.md.
Changements clés : publication directe (plus de brouillon/référent), annuaire /membres,
pages /intentions et /canaux, flux JSON publics, fin de la fusion ADNV (l'approche
vitrine déménage au niveau « canal ADNV »), plus de montants ni de visuels sur les
cartes, retrait du Calendly personnel, noindex global en attendant la décision collective.
