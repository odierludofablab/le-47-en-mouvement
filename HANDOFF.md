# HANDOFF — Le 47 en Mouvement

Ce document liste **tout ce qui reste à faire côté humain** pour passer du mode
démonstration au site branché sur Airtable et déployé sur Netlify. Le code, lui,
est prêt : il bascule automatiquement sur Airtable dès que le token existe.

---

## 1. Base Airtable « Le 47 »

Base créée le 28/07/2026 : **`appjrK77qMEmaqHZm`**

| Table | ID | Usage par le site |
|---|---|---|
| Offres 47 | `tblBqEsihZZ18JX6y` | lecture (offres natives) + écriture (dépôt en Brouillon) |
| Membres 47 | `tblU63chqIt7Kw57c` | lecture (recherche par email) + écriture (fiche membre) |
| Offres ADNV (synchro) | `tbl…` **à compléter** | lecture seule (fusionnée au catalogue) |

### 1.a — Brancher la synchro ADNV → table « Offres ADNV (synchro) »
Dans l'UI Airtable (base « Le 47 ») : **+ Add → Sync data → Airtable base**, source =
base **Catalogue ADNV** (`appoHZO80JTvS9apL` / table `tblBb7YDZsP58og1z`). ~5 clics.
Airtable crée alors une table synchronisée en lecture seule. **Copier son ID** (`tbl…`)
et le coller dans la variable `AIRTABLE_OFFRES_ADNV_SYNC_TABLE` (étape 3).

> Tant que cette variable est vide, le catalogue affiche uniquement les offres 47
> natives — aucune erreur, les offres ADNV n'apparaissent simplement pas encore.

### 1.b — Champs attendus (noms EXACTS)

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

Créer un PAT scopé :
- **base « Le 47 »** (`appjrK77qMEmaqHZm`) : `records:read` + `records:write`
- **base Catalogue ADNV** (`appoHZO80JTvS9apL`) : `records:read` (pour la synchro)

---

## 3. Variables d'environnement Netlify

`Site settings → Environment variables` (ou CLI ci-dessous) :

```bash
netlify env:set AIRTABLE_TOKEN "pat_xxx"
netlify env:set AIRTABLE_47_BASE "appjrK77qMEmaqHZm"
netlify env:set AIRTABLE_OFFRES47_TABLE "tblBqEsihZZ18JX6y"
netlify env:set AIRTABLE_MEMBRES_TABLE "tblU63chqIt7Kw57c"
netlify env:set AIRTABLE_OFFRES_ADNV_SYNC_TABLE "tbl…"   # ID de la table synchro (étape 1.a)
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
- [ ] Une fois la synchro ADNV branchée : les offres ADNV apparaissent au catalogue avec le badge réseau **ADNV**.
