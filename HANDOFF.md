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
| 2 | Lien personnel par e-mail (Brevo), `/commencer`, `/ma-fiche`, `/mes-offres` | fait |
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

## Lot 2 : le lien personnel par e-mail (20/12/2026)

Fait :
- **Une fiche, un e-mail, une clé.** `Clé de modification` : 32 caractères `[a-z0-9]`
  tirés par `crypto.randomBytes` (`src/lib/cle.ts`). Elle n'expire pas. Elle n'apparaît
  ni dans le flux JSON ni dans une page publique (liste blanche dans `versPublic`).
- **`/commencer`** (`POST /api/fiche`) : e-mail inconnu → fiche créée avec sa clé, `RGPD`,
  `RGPD — date`, e-mail de bienvenue, redirection vers `/mes-offres/nouvelle?k=…`.
  E-mail connu → **aucune écriture**, le lien part, redirection vers `/modifier?envoye=connue`.
- **`/modifier`** (`POST /api/lien`) : même réponse que l'adresse existe ou non ; une demande
  par adresse toutes les 10 minutes (`Clé demandée le`), 5 par adresse IP et par heure.
  Les 8 fiches d'avant la v4 reçoivent leur clé à la première demande.
- **`/ma-fiche?k=`** : formulaire pré-rempli (cases comprises), liste des offres avec
  « Modifier », « Retirer » / « Remettre en ligne », « Ajouter une offre », « Recevoir un
  nouveau lien » (l'ancienne clé cesse de fonctionner), « Retirer ma fiche du Vivier »
  (décoche la fiche et toutes ses offres, ne supprime rien). Clé inconnue : page « Ce lien
  n'est plus valable » avec le champ e-mail.
- **Un champ vidé efface la valeur** en base (`majFiche`, `majOffre`).
- **`/mes-offres/nouvelle?k=`** et **`/mes-offres/<id>?k=`** (`POST /api/offre?k=`) : le
  serveur vérifie que l'offre appartient à la fiche de la clé. Postures reprises de la
  fiche, langue de l'offre reprise de la page, structure, image par adresse `https`.
- **E-mails Brevo** (`src/lib/brevo.ts`, `emails.ts`) : lien personnel, bienvenue,
  notification aux mainteneurs à chaque fiche et chaque offre créée (lien Airtable + lien public).
- **Anciennes pages** : `/proposer` et `/rejoindre` → `/commencer` ; `/merci` et
  `/offre-recue` → `/modifier` (redirections 301).
- **Valeurs de listes** : toute valeur de choix est vérifiée contre `theme.ts` avant
  l'écriture (`src/lib/formulaire.ts`) ; une valeur hors liste est écartée.
- Les textes des nouvelles pages sont déjà dans le dictionnaire `src/i18n/fr.ts`
  (une clé par chaîne) : le lot 5 n'aura qu'à ajouter les trois autres langues.

Vérifié en local, mode démo : commencer → fiche créée → offre → lien (console et écran) →
`/ma-fiche?k=` pré-remplie → champ vidé effacé → retrait → remise en ligne ; e-mail connu
sur /commencer sans écriture ; clé absente des deux flux ; offre d'une autre personne refusée ;
nouveau lien qui invalide l'ancien.

Décisions prises :
- **Affichage du lien à l'écran** : seulement quand ni Airtable ni Brevo ne sont branchés
  (démo complète, pour tester en local). Avec la vraie base et sans `BREVO_API_KEY`, le
  lien n'est écrit que dans les journaux de la fonction, jamais à l'écran : sinon n'importe
  qui obtiendrait le lien d'une autre personne en tapant son e-mail.
- **L'e-mail d'une fiche ne se modifie pas** par le formulaire (une fiche, un e-mail).
- **« Retirer ma fiche »** masque la fiche et toutes les offres. **« Remettre ma fiche en
  ligne »** ne réaffiche que la fiche : les offres se remettent une à une, pour ne pas
  réafficher une offre que la personne avait retirée avant.
- **Sous-catégories** : celles d'une catégorie décochée sont effacées.
- **Portes d'entrée** : le formulaire propose les portes `Visible sur le site` ; les portes
  déjà liées à la fiche mais non proposées sont conservées à l'enregistrement.
- Après un dépôt, la personne revient sur `/ma-fiche` avec le message « Votre offre est en
  ligne. » et les trois boutons. « Voir l'offre » mène à `/offres#<id>` en attendant la
  page par offre du lot 3.
- La limite de 10 minutes s'applique aussi à l'envoi déclenché depuis /commencer (e-mail connu).
- Pages personnelles : `Cache-Control: no-store` et `Referrer-Policy: no-referrer`.

## Actions manuelles (Ludo)

Voir le §9 du brief. À faire **avant de mettre le lot 2 en ligne** :
1. **Brevo** : créer la clé API, vérifier le domaine de l'expéditeur (SPF, DKIM), puis poser
   dans Netlify `BREVO_API_KEY`, `BREVO_SENDER_EMAIL`, `BREVO_SENDER_NAME`, `REPLY_TO_EMAIL`,
   `MAINTAINERS_EMAILS`. Sans ces variables, personne ne reçoit son lien.
2. **Netlify** : vérifier `SITE_URL=https://le-vivier-47.netlify.app` (sert à écrire les liens).
3. Vérifier que la case `Visible` est cochée sur les offres à afficher : c'est la seule
   règle lue depuis le lot 1.
4. Après la mise en ligne : envoyer leur lien à Valérie, Mathieu, Alexandra, Stéphane,
   Morgane et Adrien depuis `/modifier`.
