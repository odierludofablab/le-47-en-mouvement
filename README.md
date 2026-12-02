# Le Vivier · les propositions des membres du 47

Catalogue **brut** des propositions des membres du 47 : un backend commun (Airtable),
une interface neutre de saisie et de consultation (ce site), et des **canaux** qui
construisent leurs vitrines par-dessus via un flux JSON public.
Pas de vitrine au premier niveau, pas de validation à l'entrée : la gouvernance passe
par le **partage d'intention** sur Slack (#47-gt-catalogue-des-offres).

- Production : https://le-47-en-mouvement.netlify.app (nom de travail précédent ; renommage possible côté Netlify)
- Données : base Airtable « Le 47 : Offres & Membres » `appjrK77qMEmaqHZm`
- Dépôt : https://github.com/odierludofablab/le-47-en-mouvement (Netlify déploie `main`)

## Architecture

Astro 4 (rendu hybride) + adaptateur Netlify. Les pages de contenu sont statiques ;
le catalogue, l'annuaire, la gouvernance et les API tournent en Functions (lecture
Airtable à la requête, cache 60 s : un nouveau dépôt apparaît sans redéploiement).

| Route | Rôle |
|---|---|
| `/` | le projet et ses trois principes (entrée libre, diversité, construire par-dessus) |
| `/membres` | l'annuaire : la matrice des compétences (filtres catégories / postures / causes) |
| `/offres` | le catalogue brut (filtres postures / publics / formats, tri alphabétique, pas de montants) |
| `/proposer` | fiche membre complète + dépôt d'offre, **publication directe** |
| `/rejoindre` | fiche membre seule (création ou mise à jour par email) |
| `/intentions` | la gouvernance : partage d'intention + registre public (table Airtable) |
| `/canaux` | les canaux déclarés + documentation du flux JSON |
| `/api/offres.json`, `/api/membres.json` | flux publics en lecture seule (CORS ouvert, consentements filtrés) |

Tout le site est en `noindex` tant que la visibilité n'a pas été décidée collectivement
(voir `src/layouts/Base.astro`).

## Données (Airtable, plan Free)

4 tables dans `appjrK77qMEmaqHZm` :
- **Membres 47** `tblU63chqIt7Kw57c` : identité (CDC bloc ①), compétences (bloc ② :
  6 catégories + sous-catégories conditionnelles), singularité (raison d'être,
  ingrédients, références), opt-ins (`Fiche visible sur le site`, `Email visible`),
  `Partage d'intention fait` (déclaratif). Clé d'unicité : l'email (upsert serveur).
- **Offres 47** `tblBqEsihZZ18JX6y` : bloc ③ du CDC (postures de l'offre + champs
  conditionnels coaching / soin / modalités, publics, format, type de tarification).
  Une offre déposée reçoit `Statut = ✅ Validée` (publication directe) ; pour masquer :
  repasser en `📋 Brouillon` dans Airtable.
- **Partages d'intention** `tblHZ2qtWWdHe9E8M` et **Canaux** `tblS59xhmgmTr8rgk` :
  affichés sur le site quand `Visible sur le site` est coché.

Les noms de champs contenant un tiret cadratin (`Compétences — catégories`,
`RGPD — date`…) sont des clés de jointure : ne jamais les renommer.
Les limites de caractères du CDC (titre 250, sous-titre 300, description 3000)
sont appliquées par le formulaire web (Airtable ne sait pas le faire).

### Reste à migrer (étapes 4-5 du chantier, après retours MOA)
- Champs hérités v1 encore présents (lus en repli, plus écrits) : `Réseau`, `Famille`,
  `Format`, `Publics`, prix ×3, `Note tarifaire`, `Bénéfices`, `Visuel`, `Page détail`,
  `Thématique`, `Field 9`, `Statut de validation`. À supprimer une fois les offres migrées.
- Supprimer les 5 offres et 5 membres `[EXEMPLE]` avant le lancement réel.
- Activer les notifications Airtable « nouveau dépôt » (modération a posteriori).

## Variables d'environnement (Netlify)

- `AIRTABLE_TOKEN` (secret) : PAT avec lecture/écriture sur la base 47 uniquement.
  Sans token, le site sert des fixtures de démonstration.
- Optionnels : `AIRTABLE_47_BASE`, `AIRTABLE_MEMBRES_TABLE`, `AIRTABLE_OFFRES47_TABLE`,
  `AIRTABLE_INTENTIONS_TABLE`, `AIRTABLE_CANAUX_TABLE` (les IDs ci-dessus par défaut).

## Développer, reprendre

```bash
npm install
npm run dev     # http://localhost:4321 (fixtures sans token)
npm run build   # build de production (identique au build Netlify)
```

Le code utile tient dans `src/lib` (taxonomies du CDC dans `theme.ts`, client Airtable
dans `airtable.ts`, lecture des formulaires dans `formulaire.ts`) et `src/pages`.
Pour qu'une personne de plus puisse reprendre : accès au dépôt GitHub, au site Netlify
et à la base Airtable : rien d'autre.
