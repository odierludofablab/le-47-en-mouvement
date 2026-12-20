# HANDOFF · Le Vivier du 47, version 4

Journal de la v4, tenu lot par lot (brief : `BRIEF_ClaudeCode_Vivier_v4.md`).
Ordre : 1 → 2 → 4 → 3 → 5 → 6. Un commit par lot, build vérifié à chaque fois.
Rien n'est poussé par Claude : Ludo pousse et met en ligne.

- Site : https://le-vivier-47.netlify.app
- Dépôt : `odierludofablab/le-47-en-mouvement`
- Base Airtable : `appjrK77qMEmaqHZm`

## État des lots

| Lot | Contenu | État |
|---|---|---|
| 1 | Urgences : menu mobile, consentement, prénom et nom, état vide, tournures | fait |
| 2 | Lien personnel par e-mail (Brevo), `/commencer`, `/ma-fiche`, `/mes-offres` | fait |
| 4 | Vocabulaire et schéma : `/amis`, `/portes`, clés JSON, champs hérités | fait |
| 3 | Pages par personne et par offre, cartes, filtres, photo, portes | fait |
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

## Lot 4 : vocabulaire et schéma (20/12/2026)

Fait :
- **Adresses.** `/membres` → `/amis`, `/canaux` → `/portes`, `/api/membres.json` →
  `/api/amis.json` (301, `astro.config.mjs`). Tous les liens internes suivent.
- **Flux JSON** (`src/lib/flux.ts`, construit champ par champ) :
  - `/api/amis.json` : la liste s'appelle `amis` (ex `membres`). Nouveaux champs `langues`
    (codes `fr`, `en`, `vi`, `id`, sinon `autre`), `lieux`, `portes` (`{slug, nom}`),
    `photo` (adresse `/api/photo/<id>` si la fiche a une photo, sinon `null`), `page`, `maj`.
  - `/api/offres.json` : `amiId` (ex `membreId`), `langue` (code), `structure`, `portes`
    (slugs des portes de la personne), `page`.
  - `membreId` reste servi en double de `amiId` **pendant une version** (déprécié, documenté
    sur `/portes`). À retirer à la version suivante.
  - `?porte=<slug>` sur les deux flux.
- **`/api/photo/<id>?w=`** : redirection 302 vers l'adresse temporaire d'Airtable (vignette
  « large » jusqu'à 512 px, image entière au-delà), gardée 30 minutes, seulement pour une
  fiche visible. L'affichage des photos arrive au lot 3.
- **`theme.ts`** : « Amis du 47 (ADNV, i-WE, IROCO…) », listes `LANGUES`, `LIEUX`,
  `LANGUES_OFFRE`, correspondances `LANGUE_PAR_CODE` / `CODE_PAR_LANGUE`.
- **`/portes`** : la page reprend /canaux, liste les portes d'entrée visibles (actives puis
  en projet) et documente le flux avec ses nouvelles clés.
- README, `package.json` (description, version 4.0.0) et `.env.example` (ajout de
  `ADMIN_KEY` et `RELECTURE_DOC_URL`) au vocabulaire du Vivier.

Vérifié en local : les cinq anciennes adresses répondent 301 ; les flux sortent les nouvelles
clés ; `?porte=le-47-paris` ne garde que la fiche et l'offre rattachées ; aucune clé ni
e-mail privé dans les flux ; aucun « membres » ni tiret long dans le texte visible des pages.

### Champs que le code ne lit plus et n'écrit plus

Vérifié par recherche dans `src/`. Ils peuvent être supprimés dans Airtable **après** la mise
en ligne de ce lot et un export de sauvegarde (le code, lui, ne supprime rien) :

- **Amis du 47** : `Réseau`, `Statut de validation`, `Field 9`.
- **Offres 47** : `Statut`, `Thématique`, `Réseau`, `Famille`, `Format`, `Publics`,
  `Prix fixe (€)`, `Prix plancher (€)`, `Prix plafond (€)`, `Note tarifaire`, `Bénéfices`,
  `Page détail`, et le lookup `Prestataire (nom)` (le nom est lu par le lien `Prestataire`).

Toujours lus : `Statut` des tables **Canaux** et **Partages d'intention** (ce n'est pas le
même champ que le `Statut` des offres).

Décisions prises :
- **Choix « Collectifs 47 (…) »** du champ `Réseaux` : le code écrit désormais « Amis du 47
  (ADNV, i-WE, IROCO…) » et affiche l'ancien libellé sous le nouveau nom (`reseauActuel`).
  Tant que le choix n'est pas renommé dans Airtable, `typecast` créerait un second choix à
  la première écriture : **renommer le choix au moment de la mise en ligne** (voir plus bas).
- Les noms des variables d'environnement `AIRTABLE_MEMBRES_TABLE` et `AIRTABLE_CANAUX_TABLE`
  sont gardés (ce sont ceux du brief et de Netlify) ; la table Airtable « Canaux » garde son nom.
- `page` pointe vers `/amis#<id>` et `/offres#<id>` en attendant les pages du lot 3.
- `portes` d'une offre = les portes de la personne qui la porte (il n'y a pas de lien
  offre → porte dans la base).

## Lot 3 : pages, cartes, formulaires (20/12/2026)

Fait :
- **Page par personne `/amis/<prenom-nom>`** : photo ou initiales, nom, métier, raison d'être
  en exergue, ingrédients, langues, lieux, portes d'entrée, ses offres, puis le détail
  (postures, compétences par catégorie, pratiques, causes, réseaux, références), contact,
  « Fiche mise à jour en décembre 2026 ». Slug sans accent ; en cas d'homonyme la fiche la
  plus ancienne garde le slug nu, les suivantes prennent `-2`, `-3`. Une fiche non visible
  répond 404 (« Cette fiche n'est pas affichée »).
- **Page par offre `/offres/<id>`** : titre, sous-titre, porteur (lien vers sa page si elle
  est visible), structure, publics, format, tarification, langue, description, image, contact.
- **Cartes allégées** (`AmiCard`, `OffreCard`) avec « Voir la fiche » / « Voir l'offre ».
  La langue d'une offre n'est signalée que si elle diffère de celle de la page.
- **Étiquettes** : une règle par famille dans `global.css` (`.tag-posture`, `.tag-cause`,
  `.tag-comp`, `.tag-neutre`), appliquée sur les cartes et les pages.
- **Filtres** : « Langue » et « Où » apparaissent dès que deux valeurs existent dans les
  données ; état dans l'URL (`lng`, `ou`).
- **Photo** : champ « Photo » dans le formulaire de fiche (JPEG, PNG ou WebP, 3 Mo au plus),
  « Retirer ma photo », envoi vers le champ `Photo` d'Airtable ; `/api/photo/<id>?w=` la
  sert (96 px sur les cartes, 240 px sur la page, `alt` = prénom et nom).
- **Image de partage** `public/og-vivier.png` (1200 × 630) et `og:image` sur toutes les
  pages ; la page d'une personne utilise sa photo, celle d'une offre son visuel.
- **Accueil** : bandeau en deux phrases courtes, trois étapes du nouveau parcours, bandeau
  de points réduit et placé au-dessus du texte sur téléphone.
- **Pied de page** : colonnes « Explorer », « Le commun », « Portes d'entrée » (actives puis
  en projet), « Autour », et la ligne de crédit demandée.
- **`/portes/<slug>`** : nom, porteur, ligne éditoriale, statut, lien vers le site, fiches et
  offres rattachées, adresse du flux filtré.
- Favicon (`public/favicon.svg`) : plus d'erreur 404 dans la console.
- Le flux donne maintenant les vraies adresses dans `page` (`/amis/<slug>`, `/offres/<id>`).

Vérifié en local : toutes les pages répondent ; fiche non visible et offre inconnue en 404 ;
photo envoyée, refusée (trop lourde, mauvais format) puis retirée ; filtres « Langue » et
« Où » ; aucun défilement horizontal à 375 px ; en-tête sur une ligne ; aucune image sans
`alt` ; aucun tiret long ni « membres » dans le texte visible.

**Lighthouse** (serveur de développement local, mobile) : accessibilité **100** sur l'accueil,
`/amis`, `/offres`, une page de personne et une page d'offre ; bonnes pratiques 96 avant le
favicon. Deux mesures restent à faire sur le site en ligne :
- **Performance** : la mesure locale (57 à 63) porte sur le serveur de développement, non
  minifié ; elle ne dit rien du site construit. À mesurer après la mise en ligne.
- **SEO : 63 à 66**, à cause de `noindex, nofollow`, gardé volontairement tant que la
  visibilité du Vivier n'a pas été décidée. Le critère « ≥ 90 » ne peut pas être atteint
  sur ce point sans retirer cette balise : décision à prendre par Ludo.

Décisions prises :
- **« Filtres repliés sous 8 éléments »** : compris comme « sous 8 fiches (ou 8 offres), le
  panneau de filtres est replié » ; la recherche reste visible, et le panneau s'ouvre seul
  dès qu'un filtre est posé. Le seuil est `SEUIL_FILTRES` dans `src/lib/filter.ts`.
- **Étapes de l'accueil** : les trois étapes du brief remplacent les quatre de la v3 ;
  l'étape « ⓪ Partagez votre intention » ne figure plus dans le parcours de dépôt (le
  partage d'intention reste demandé pour reprendre des offres sur un autre site).
- **Photo** : limite à 3 Mo (une fonction Netlify n'accepte pas plus de 6 Mo, encodage
  compris). La nouvelle photo remplace l'ancienne dans le champ `Photo`. Elle n'est servie
  que si la fiche est visible. L'envoi utilise l'API de contenu d'Airtable
  (`content.airtable.com`) : **non testé contre la vraie base** (pas de jeton en local).
- **Filtre « Où » des offres** : il porte sur les lieux de la personne qui porte l'offre
  (une offre n'a pas de lieu propre). Ces lieux ne sortent pas dans le flux des offres.
- **Menu** : le bouton « Menu » remplace les liens sous 1040 px (au lieu de 900), pour
  garder l'en-tête sur une ligne ; l'accent de couleur des personnes est un peu plus sombre
  (contraste AA des étiquettes).
- Le lien « Les coulisses » du pied de page arrive avec la page, au lot 6.
- Les textes des pages touchées sont dans `src/i18n/fr.ts`. Restent en dur pour le lot 5 :
  `/intentions`, `/portes`, 404.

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

À faire **au moment de mettre le lot 4 en ligne** :
5. **Airtable, champ `Réseaux`** (table Amis du 47) : renommer le choix « Collectifs 47 (…) »
   en « Amis du 47 (ADNV, i-WE, IROCO…) », à l'identique.
6. **Airtable, table Canaux** : cocher « Visible sur le site » sur les portes à afficher.
7. **Airtable** : après un export de sauvegarde, supprimer les champs hérités listés au lot 4.
8. Prévenir les sites qui lisent le flux : `membres` devient `amis`, `membreId` devient `amiId`
   (l'ancien nom reste servi une version).
