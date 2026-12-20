# HANDOFF · Le Vivier du 47, version 4

Journal de la v4, tenu lot par lot (brief : `BRIEF_ClaudeCode_Vivier_v4.md`).
Ordre : 1 → 2 → 4 → 3 → 5 → 6. Un commit par lot, build vérifié à chaque fois.
Rien n'est poussé par Claude : Ludo pousse et met en ligne.

- Site : https://le-vivier-47.netlify.app
- Dépôt : `odierludofablab/le-47-en-mouvement`
- Base Airtable : « Le 47 : Offres & Membres » `appjrK77qMEmaqHZm`

## État des lots

| Lot | Contenu | État |
|---|---|---|
| 1 | Urgences : menu mobile, consentement, prénom et nom, état vide, tournures | fait |
| 2 | Lien personnel par e-mail (Brevo), `/commencer`, `/ma-fiche`, `/mes-offres` | à faire |
| 4 | Vocabulaire et schéma : `/amis`, `/portes`, clés JSON, champs hérités | à faire |
| 3 | Pages par personne et par offre, cartes, filtres, photo, portes | à faire |
| 5 | Quatre langues | à faire |
| 6 | Compteurs, « Les coulisses », export | à faire |

## Lot 1 : urgences (20/12/2026)

Fait :
- **Menu mobile.** Sous 900 px, bouton « Menu » (`aria-expanded`, `aria-controls`), panneau
  sous l'en-tête, fermeture à la touche Échap (le focus revient sur le bouton) et au clic
  hors menu. « Déposer mes offres » reste visible. Vérifié à 390 px : une seule ligne,
  aucun défilement horizontal. Sans JavaScript, les liens restent affichés.
- **Consentement.** Case « fiche visible » décochée par défaut, nouveau libellé. Case
  « intention partagée » : « simple déclaration ».
- **Prénom et nom** sur les cartes d'offres, lus par le lien `Prestataire` (plus par le
  lookup `Prestataire (nom)`), et pris en compte par la recherche. La recherche ignore
  aussi les accents (« riviere » trouve « Rivière »).
- **« Voir sa fiche »** seulement si la fiche est visible ; sinon le nom, sans lien.
- **État vide** des filtres, avec le bouton « Tout afficher » (offres et fiches).
- **Tournures** de la recette du 04/12 (accueil, intro de /offres, tarification, fiche).
- **Contact** : un seul composant (`Contact.astro`), « Écrire à Prénom » si l'e-mail est
  visible, sinon « Contacter via Slack ».
- **Visibilité** : `Visible` (offres) et `Fiche visible sur le site` (fiches) sont les
  seules règles lues. `Visible: true` est écrit à la création d'une offre. Les champs
  `Statut` (offres) et `Statut de validation` (fiches) ne sont plus lus ni écrits.
- /intentions affiche aussi les notes de chaque partage d'intention.

Décisions prises :
- La couche de données est refaite (`src/lib/airtable.ts`, `donnees.ts`, `amis.ts`,
  `offres.ts`). Le mode démo (sans `AIRTABLE_TOKEN`) travaille sur des enregistrements
  d'exemple au format Airtable, gardés en mémoire, en lecture et en écriture : c'est ce
  qui permet de dérouler les parcours du lot 2 en local sans toucher à la base.
- Une offre visible dont la fiche n'est pas visible reste affichée : le nom de la personne
  apparaît sans lien, et `membreId` vaut `null` dans le flux.
- « Votre fiche, pour commencer […] Votre e-mail suffit pour la créer. » : appliqué à
  l'introduction de /rejoindre (page remplacée par /commencer au lot 2).
- « email » devient « e-mail » dans les textes visibles touchés.
- Les formulaires /proposer et /rejoindre gardent pour ce lot le comportement de la v3
  (compléter la fiche qui porte le même e-mail). Le lot 2 le remplace par le lien personnel.
- L'espace insécable avant `: ; ? !` est posée sur les textes touchés ; elle sera
  appliquée partout par le dictionnaire français au lot 5.

## Actions manuelles (Ludo)

Voir le §9 du brief. Rien de nouveau pour le lot 1 : il peut être poussé tel quel.
Vérifier après mise en ligne que la case `Visible` est bien cochée sur les offres à
afficher (c'est désormais la seule règle : une offre « ✅ Validée » sans `Visible` ne sort plus).
