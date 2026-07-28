# Le 47 en Mouvement

La vitrine des offres du **47** (47 bd de Sébastopol, Paris 1ᵉʳ) — tous les métiers
présents au lieu : formation, conseil, création, art, tech, soin, événementiel.
Un membre, une offre, une porte d'entrée. Porté par **Ludofablab** (branding discret).

Site autonome **Astro + Netlify**, alimenté par **Airtable**, avec repli automatique
sur des fixtures de démonstration tant qu'aucun token n'est configuré.

> Distinct du site **offres-47-adnv** (prisme resserré formation/teambuilding ADNV).
> Ici le périmètre est **tous les métiers du 47**, et le catalogue **fusionne** les
> offres natives du 47 avec les offres ADNV synchronisées.

---

## Démarrer en local

```bash
npm install          # (déjà installé si node_modules est présent)
npm run dev          # http://localhost:4321
```

Sans fichier `.env`, le site tourne en **mode démonstration** : il sert les
14 offres du prototype. Aucune clé n'est nécessaire pour développer l'apparence.

Pour brancher Airtable en local, copier `.env.example` en `.env` et renseigner
`AIRTABLE_TOKEN` (cf. `HANDOFF.md`).

```bash
npm run build        # build de production (dist/)
npm run preview      # prévisualise le build
```

---

## Architecture

```
src/
  layouts/Base.astro         En-tête, pied de page, SEO/OG, charte
  components/
    OffreCard.astro          Carte d'offre : badge Famille + Réseau, image cascade, prix gracieux, CTA
    Partenaires.astro        Section « Le 47 & ses partenaires » (opt-in)
  lib/
    theme.ts                 Taxonomie : 7 familles, réseaux, publics, statuts, helpers
    offres.ts                Modèle unifié + mapping (Offres 47 natives + Offres ADNV synchro)
    fixtures.ts              Les 14 offres du prototype (repli démo)
    filter.ts                Filtres catalogue (famille / réseau / public / recherche)
    airtable.ts              Client serveur : lecture fusionnée + upsert membre + création offre
    validation.ts            Validation serveur, honeypot
  pages/
    index.astro              Accueil / Rejoindre (hero, familles, tunnel, partenaires)
    offres.astro             Catalogue filtrable (filtres reflétés en query params)
    rejoindre.astro          Formulaire d'accueil membre → /api/accueil
    proposer.astro           Formulaire de dépôt d'offre → /api/offre
    merci.astro              Confirmation accueil
    offre-recue.astro        Confirmation dépôt (rappel : tout en Brouillon)
    styleguide.astro         Design system (noindex)
    404.astro
    api/
      offres.ts              GET  — lecture fusionnée + filtre Statut serveur (JSON minimal)
      accueil.ts             POST — crée/réutilise une fiche Membres 47
      offre.ts               POST — upsert membre + crée une Offre 47 en Brouillon
```

### Rendu hybride
Les pages de contenu sont **pré-rendues** (statiques). Le catalogue et les 3 routes
API déclarent `export const prerender = false` et tournent en **Function serverless**
(lecture Airtable à la requête, cache court 60 s).

---

## Règles de sécurité appliquées

- **Token serveur uniquement.** `AIRTABLE_TOKEN` n'est lu que côté serveur (Functions),
  jamais exposé au client, jamais committé. `.env` est ignoré par git.
- **Filtre de publication côté serveur.** Le catalogue n'affiche QUE les statuts
  `⏸ En prod` et `✅ Validée` — filtré dans la Function, jamais côté client.
- **Non destructif.** Aucune modification/suppression. Toute offre déposée arrive en
  `📋 Brouillon`. Le membre est réutilisé s'il existe (upsert par email), jamais écrasé.
- **Anti-spam.** Honeypot + validation serveur + limites de taille sur chaque formulaire.
- **RGPD.** Consentement obligatoire sur les deux formulaires.

---

## Modèle de données (deux bases Airtable, fusionnées via l'API)

Pas de table synchronisée (indisponible sur le plan Free) : le catalogue lit **deux
bases distinctes** via l'API et les fusionne dans un modèle unifié.

| Source | Base / table | Réseau |
|---|---|---|
| **Offres 47** | base « Le 47 » `appjrK77qMEmaqHZm` / `tblBqEsihZZ18JX6y` | champ `Réseau` |
| **Offres ADNV** | base « Catalogue ADNV » `appoHZO80JTvS9apL` / `tblBb7YDZsP58og1z` | forcé à `ADNV`, Famille déduite du Format/Marché |

Les deux sont filtrées sur `Statut ∈ {⏸ En prod, ✅ Validée}` côté serveur. Le token
Airtable doit avoir un **accès lecture aux deux bases** (+ écriture sur la base 47).

Voir `HANDOFF.md` pour les IDs, les noms de champs exacts et les actions manuelles.
