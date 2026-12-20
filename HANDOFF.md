# HANDOFF · Le Vivier du 47, versions 4 et 5

Journal tenu lot par lot. v4 : lots 1 à 6 (brief `BRIEF_ClaudeCode_Vivier_v4.md`, ordre
1 → 2 → 4 → 3 → 5 → 6). v5 : lots 7 et 8 (brief `BRIEF_ClaudeCode_Vivier_v5_lots7-8.md`).
Un commit par lot, build vérifié à chaque fois.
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
| 5 | Quatre langues | fait |
| 6 | Compteurs, « Les coulisses », export | fait |
| 7 | v5 · Lisibilité, accueil, menus, en-têtes de sécurité | fait |
| 8 | v5 · La carte des amis | fait |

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

## Lot 5 : quatre langues (20/12/2026)

Fait :
- **Adresses** : le français reste à la racine ; `/en/…`, `/vi/…`, `/id/…` rendent les mêmes
  pages. Une page n'existe qu'une fois : la route `src/pages/[lang]/[...chemin].astro` note
  la langue (`Astro.locals.locale`) puis rend la page française correspondante.
  `astro.config.mjs` déclare `i18n` (`defaultLocale: 'fr'`, quatre langues,
  `prefixDefaultLocale: false`).
- **Dictionnaires** `src/i18n/fr.ts` (source, 334 clés), `en.ts`, `vi.ts`, `id.ts` ; `t(cle, locale)`.
  Une clé absente d'une langue retombe sur le français. Toutes les pages et tous les
  formulaires passent par le dictionnaire.
- **Listes de choix** : `src/i18n/listes.ts` et `listes-en.ts`, `listes-vi.ts`, `listes-id.ts`
  (173 libellés par langue). Les valeurs écrites en base restent les libellés français.
- **`hreflang`** (quatre langues et `x-default`) et adresse canonique sur chaque page.
- **Sélecteur « FR · EN · VI · ID »** dans l'en-tête (dans le panneau « Menu » sur petit
  écran) et en pied de page ; il garde la page courante et ses paramètres.
- **Formulaires** : le champ caché `lang` porte la langue ; les redirections, le lien
  personnel et les e-mails (lien, bienvenue) suivent la langue de la page.
- **`Langue de l'offre`** proposée d'après la langue de la page, modifiable.
- **Recherche** : accents ignorés dans les quatre langues (« tu van » trouve « Tư vấn »,
  « tran » trouve « Trần »).
- **Accueil** : inchangé en français ; encart « Friends of Officience » en anglais ; encart
  Officience tout en haut de la page en vietnamien et en indonésien.
- **Page introuvable** rendue à la demande, dans la langue de l'adresse ; une fiche, une
  offre ou une porte non affichée garde sa propre page (« Cette fiche n'est pas affichée »).

Vérifié : sur le site construit (fonction Netlify appelée en local), les quatre langues
répondent sur l'accueil, les listes, les pages par personne, par offre et par porte, les
formulaires et la page introuvable. Parcours complet en vietnamien en mode démo : fiche
créée depuis `/vi/commencer` → `/vi/mes-offres/nouvelle` (langue « Vietnamien » présélectionnée)
→ offre en ligne avec `langue: "vi"` dans le flux → e-mail de bienvenue en vietnamien avec
un lien `/vi/ma-fiche`. Diacritiques vietnamiens empilés (ấ, ễ, ở, ữ, ặ) présents dans
Raleway en gras : pas de police de repli nécessaire.

Décisions prises :
- **Notifications aux mainteneurs** : toujours en français.
- **Contenus saisis par les personnes** (fiches, offres, portes, intentions) : affichés tels
  quels, jamais traduits.
- **`/portes`, documentation du flux** : traduite ; les noms de champs restent tels quels.
- **`/intentions`, « Déposer ses offres »** : le texte ne demande plus de partager son
  intention avant un dépôt (publication directe) ; il invite à annoncer son arrivée.
- **En développement seulement** : une page à adresse variable (`/vi/amis/<slug>`,
  `/en/offres/<id>`, `/id/portes/<slug>`) répond 500 tant que sa version française n'a pas
  été ouverte une fois depuis le démarrage du serveur local (limite d'`astro dev`). Le
  site construit n'a pas ce défaut.

### Traductions à relire

Le vietnamien et l'indonésien sont une première traduction complète : chaque chaîne de
`vi.ts` et `id.ts` porte `// à relire`. Termes les moins sûrs, à soumettre aux relecteurs :

| Clé ou valeur | Français | Anglais | Vietnamien | Indonésien |
|---|---|---|---|---|
| `fiche.postures` | Postures | Roles | Vai trò | Peran |
| `filtre.causes` | Causes | Causes | Lĩnh vực tâm huyết | Kepedulian |
| `fiche.raison` | Ma raison d'être | My purpose | Lý do tồn tại của tôi | Tujuan saya |
| `fiche.ingredients` | Mes ingrédients | My ingredients | Nguyên liệu của tôi | Bahan-bahan saya |
| `pied.intentions` | Les partages d'intention | Shared intentions | Các chia sẻ ý định | Berbagi niat |
| `nav.portes` | Reprendre des offres | Feature offers | Giới thiệu lại đề xuất | Menampilkan penawaran |
| `nav.deposer` | Déposer mes offres | Post my offers | Đăng đề xuất của tôi | Pasang penawaran saya |
| `maFiche.offre.retirer` | Retirer | Take down | Gỡ xuống | Tarik |
| `maFiche.offre.remettre` | Remettre en ligne | Put back online | Hiển thị lại | Tayangkan lagi |
| `pied.portes` | Portes d'entrée | Entry doors | Cửa vào | Pintu masuk |
| `portes.flux.h2` | Le flux de données | The data feed | Luồng dữ liệu | Umpan data |
| `intentions.titre` | La gouvernance | Governance | Quản trị | Tata kelola |
| `pied.commun` | Le commun | The commons | Của chung | Milik bersama |
| `pied.autour` | Autour | Around us | Xung quanh | Seputar |
| `carte.voirFiche` | Voir la fiche | View the profile | Xem hồ sơ | Lihat profil |
| `carte.voirOffre` | Voir l'offre | View the offer | Xem đề xuất | Lihat penawaran |
| `pOffre.structure` | Offre portée par {structure} | Offer carried by {structure} | Đề xuất do {structure} đứng tên | Penawaran dibawa oleh {structure} |
| `porte.porteur` | Portée par {porteur} | Carried by {porteur} | Do {porteur} phụ trách | Dibawa oleh {porteur} |
| `porte.statut.projet` | En projet | Planned | Đang chuẩn bị | Direncanakan |
| `liste.demo.html` | Mode démonstration. Ces contenus sont des exemples. | Demo mode. This content is made of examples. | Chế độ minh họa. Các nội dung này là ví dụ. | Mode demonstrasi. Isi ini hanya contoh. |
| `officience.titre` | Bienvenue aux amis d'Officience. | Welcome, friends of Officience. | Chào mừng những người bạn của Officience. | Selamat datang, teman-teman Officience. |
| `nav.amis` | Les amis | The friends | Những người bạn | Teman-teman |
| `nav.offres` | Les offres et services | Offers and services | Đề xuất và dịch vụ | Penawaran dan layanan |
| liste | Libre | Pay what you want | Tự chọn mức phí | Bebas |
| liste | En conscience | Pay what feels right | Trả theo mức bạn thấy xứng đáng | Bayar sesuai yang Anda rasa pantas |
| liste | Réglementé | Regulated | Theo quy định | Diatur oleh peraturan |
| liste | Gouvernance Opale | Teal governance | Quản trị Opale (tổ chức Teal) | Tata kelola Teal (Opale) |
| liste | Altérité | Otherness | Tôn trọng sự khác biệt | Keberbedaan (menghargai yang lain) |
| liste | Technologies AIC | AV & ICT | Công nghệ nghe nhìn & ICT | Teknologi AIK |
| liste | Accompagnement | Support | Đồng hành | Pendampingan |
| liste | Coaching & Co-dev' | Coaching & peer co-development | Coaching & Đồng phát triển (co-dev) | Coaching & pengembangan bersama (co-development) |
| liste | Facilitation graphique | Graphic facilitation | Điều phối bằng hình ảnh | Fasilitasi grafis |
| liste | Sophrologie | Sophrology | Sophrology (thư giãn thân tâm) | Sofrologi |
| liste | Fasciathérapie | Fascia therapy | Trị liệu cân mạc | Terapi fasia |
| liste | Énergétique traditionnelle chinoise | Traditional Chinese energetics | Khí học cổ truyền Trung Hoa | Pengobatan energi tradisional Tiongkok |
| liste | Associations & ESS | Nonprofits & social economy | Hiệp hội & Kinh tế xã hội | Perkumpulan & ekonomi sosial |
| liste | Groupes de place & assos pro | Industry groups & pro associations | Nhóm ngành & hiệp hội nghề nghiệp | Kelompok sektor & asosiasi profesi |
| liste | Institutionnels | Public institutions | Cơ quan, tổ chức công | Lembaga publik |
| liste | Objection en cours | Objection under discussion | Đang có ý kiến phản đối | Ada keberatan yang sedang dibahas |

Les valeurs ci-dessus sont extraites des dictionnaires. Les traducteurs ont signalé ces
doutes : « postures » rendu par « rôles » en anglais, vietnamien et indonésien ; « une offre »
en vietnamien (« đề xuất » se lit aussi « proposition ») ; « niat » (intention) a une couleur
religieuse en indonésien ; « Libre » et « En conscience » peuvent sembler trop proches ;
« Le commun » et « La gouvernance » n'ont pas d'équivalent direct ; « Technologies AIC » est
un sigle sans équivalent ; les termes de soin (sophrologie, fasciathérapie, énergétique
chinoise) et les notions françaises (ESS, groupes de place, institutionnels) sont approchés.
« Coaching » est laissé en anglais en vietnamien et en indonésien. En anglais, « le Vivier »
seul est rendu par « the Vivier ».

## Lot 6 : compteurs, « Les coulisses », export (20/12/2026)

Fait :
- **Compteurs d'usage** (`src/lib/usage.ts`, magasin Netlify Blobs `usage`) : une clé
  `AAAA-MM-JJ/<page|flux>/<langue>` par jour. Aucune adresse IP, aucun identifiant, aucune
  adresse de page précise : toutes les pages par personne comptent pour `ami`, toutes les pages
  par offre pour `offre`. Les lectures du flux comptent sous `flux-offres` et `flux-amis`
  (langue `-`). Si Blobs ne répond pas, le compteur journalise et la page s'affiche quand même.
- **`/coulisses`** : page publique en français, titres dans les quatre langues. Six parties :
  les chiffres (fiches affichées, offres en ligne, dernière fiche créée sans nom, offres par
  langue, fiches et offres par porte, lectures des 30 derniers jours en barres SVG), qui s'en
  occupe, les portes d'entrée et leur statut, les traductions, le journal, la santé de l'outil.
- **Relecture des traductions** : formulaire (e-mail, prénom, langues, accord) → `POST
  /api/relecture` → table Relecteurs, e-mail à la personne avec le lien du document
  (`RELECTURE_DOC_URL`), notification aux mainteneurs.
- **Journal** : `src/content/journal.md` (v2, v3, v4), affiché tel quel.
- **Export** : `GET /api/export.csv?k=<ADMIN_KEY>` rend toutes les fiches et toutes les offres
  (séparateur `;`, UTF-8 lisible par un tableur). Les champs `Clé de modification`,
  `Clé demandée le` et `Photo` n'y figurent jamais.
- **Base en panne** : les pages servent la dernière copie connue, gardée en mémoire et, toutes
  les dix minutes, dans le magasin Blobs `cache` ; `/coulisses` l'annonce.
- Lien « Les coulisses » dans le pied de page, colonne « Le commun ».

Vérifié en local (mode démo) : les six parties s'affichent ; un navigateur compte, un robot
(« Googlebot ») ne compte pas, une page introuvable ne compte pas ; formulaire de relecture
incomplet ou langue hors liste → refusé, complet → inscrit, même adresse une seconde fois →
aucune écriture ; export sans clé ou avec une mauvaise clé → 404, avec la bonne clé → CSV sans
aucune clé de modification ; 375 px sans défilement horizontal ; `npm run build` passe.

Décisions prises :
- **Prénom des relecteurs** : il ne s'affiche sur `/coulisses` qu'une fois la case « Accès au
  document donné » cochée dans Airtable. Un prénom saisi dans un formulaire ouvert ne part
  donc pas en ligne tout seul.
- **Adresse déjà inscrite** : rien n'est réécrit dans la table, le lien du document repart.
- **Robots** : reconnus par leur nom d'agent et non comptés. L'agent n'est pas gardé.
- **Une lecture** = un affichage de page. Sans identifiant, deux affichages par la même
  personne comptent pour deux.
- **« flux : répond »** reflète la dernière lecture de la base par le site, pas un appel de
  l'adresse du flux par elle-même.
- **Export** : sans `ADMIN_KEY` (ou avec une clé de moins de 16 caractères), l'adresse répond
  404. Dix essais par heure et par adresse IP.
- **Date du journal** : la v4 porte le 20/12/2026, date de fin du travail. À corriger dans
  `src/content/journal.md` si la mise en ligne a lieu un autre jour.
- **Avertissement de construction** « journal.md must live in a content/... collection
  subdirectory » : sans effet, le fichier est à l'endroit demandé par le brief.

Non vérifié (impossible en local) : Netlify Blobs sur le site déployé (compteurs et copie de
secours), l'écriture dans la vraie table Relecteurs, l'envoi Brevo, la version en ligne
(`COMMIT_REF`) affichée dans « La santé de l'outil ».

## Lot 7 : lisibilité, accueil, menus (v5, 20/12/2026)

Fait :
- **Typographie** (`global.css`) : quatre niveaux. Titre d'entrée (H1 de l'accueil, classe
  `.titre-entree`), titres de section (H2, et H1 des pages intérieures), accroche `.lead`
  (1.25rem, graisse 400, bleu nuit plein), corps à 17 px et 1.6 d'interligne, colonnes de
  texte à 68 caractères. Graisse 300 seulement sur `.citation` et l'exergue des fiches. Petits
  textes à 14 px au moins (étiquettes, aides, pastilles, pied de page), surtitre à 13 px.
  Anneau de focus de 3 px décalé de 3 px. Liens cobalt sans soulignement au repos.
- **Accueil** (`index.astro`) : bandeau en deux colonnes (le banc reste à droite jusqu'au lot 8),
  accroche d'une phrase, deux boutons ; trois tuiles vivantes (amis, offres, lieux) lues par
  `getVivier()` ; « Les derniers arrivés » (3 fiches, 4 au-delà de 1 200 px) avec `AmiCard`
  en version `compact` ; « Comment ça marche » en trois étapes et un volet « Vous cherchez
  plutôt une compétence ? » ; une ligne de gouvernance. Les deux parcours, les trois piliers
  et le bloc Slack sont retirés ; leurs clés aussi (aucune autre page ne les lisait).
  Mesuré en démo : 150 mots dans la page hors pied de page, avec 2 fiches affichées
  (environ 175 avec 3).
- **Pages intérieures** : H1, accroche d'une phrase (`*.lead`), puis le détail en corps de texte
  (`*.detail`) ; sur `/portes`, le détail est dans un volet « En savoir plus ». `/modifier` :
  l'accroche propose « ou créez la vôtre » avec le lien vers `/commencer`.
- **En-tête** : quatre entrées (Les amis, Les offres, Reprendre des offres, Ma fiche) et le
  bouton « Déposer mes offres » ; « Les intentions » ne reste que dans le pied de page. Section
  courante soulignée en sapin (`aria-current="page"`). La petite ligne sous le nom du site est
  retirée. Sélecteur de langue : un bouton `FR ▾` (un `<details>`) qui ouvre les quatre
  langues en toutes lettres, `lang` et `hreflang` sur chaque entrée, fermeture à Échap et au
  clic dehors. Ombre légère au défilement.
- **Panneau mobile** : bouton « Menu » à trois traits, « Fermer » une fois ouvert ; panneau
  plein hauteur depuis la droite, fond ivoire, entrées de 56 px, « Déposer mes offres » puis
  le sélecteur de langue en bas ; défilement de la page bloqué, focus piégé dans le panneau
  (bouton compris), Échap ferme et rend le focus au bouton, un voile derrière ferme au clic.
- **Pied de page** : titres en `<p class="pied-titre">`, liens de 44 px de haut.
- **`/commencer`** : barre d'étapes `1 · Ma fiche → 2 · Ma première offre → 3 · Mon lien`
  (composant `Etapes.astro`), aussi sur `/mes-offres/nouvelle?bienvenue=1` (étape 2) et sur
  `/ma-fiche?ok=offre` quand c'est la première offre (étape 3). Le volet « Pour être trouvé »
  est replié, son texte d'aide visible sur le titre ; les postures et les références y
  descendent. Restent ouverts : 9 champs (prénom, nom, e-mail, métier, langues, lieux, photo,
  raison d'être, ingrédients) et les cases.
- **Cartes de fiche** : 4 postures au plus puis `+N` (3 sur l'accueil).
- **Les coulisses** : le tableau « Par porte d'entrée » laisse place à « Les portes se
  rempliront quand les amis auront choisi la leur. » tant que tout est à 0.
- **`netlify.toml`** : `Content-Security-Policy` (telle que le brief la donne),
  `X-Frame-Options: DENY`, `X-Content-Type-Options`, `Referrer-Policy`.
- Textes nouveaux dans les quatre dictionnaires (48 clés), vi et id marqués `// à relire`.

Vérifié en local (mode démo) : les pages répondent 200 dans les quatre langues ; panneau
mobile au clavier (Tab et Maj+Tab tournent dans le panneau, Échap ferme le sélecteur puis le
panneau, défilement bloqué puis rendu) ; sélecteur de langue ouvert au clavier ; 375 px sans
défilement horizontal ; dépôt complet en démo (fiche → étape 2 → offre → étape 3) ; CSP testée
avec un relais local qui ajoute les en-têtes de `netlify.toml` : polices Google, photos et
styles chargés, aucune violation (un script externe de test est bien bloqué) ;
`npm run build` passe.

Décisions prises :
- **Seuil du panneau mobile à 1 080 px**, pas 900 : avec les libellés indonésiens, l'en-tête
  complet demande environ 1 030 px (vietnamien 990, français 910, anglais 820). En dessous de
  1 080 px, le panneau prend le relais dans toutes les langues.
- **Liens dans le texte** : sans soulignement au repos comme demandé, mais en graisse 600, pour
  qu'ils se distinguent du corps autrement que par la couleur (accessibilité).
- **Tuile « lieux »** : elle mène à `/amis` (le filtre des lieux s'appelle `ou` et se choisit
  dans le volet des filtres). Elle compte toutes les valeurs distinctes de « Où j'interviens »,
  « À distance » et « Autre » compris.
- **Volet « Pour être trouvé » en modification** (`/ma-fiche`) : il s'ouvre si la fiche y a
  déjà quelque chose, pour ne pas cacher des choix existants. À la création, il est replié.
- **Étape 3** : affichée sur la confirmation de la première offre seulement (une seule offre
  dans la fiche), pas aux offres suivantes.

Non vérifié (impossible en local) : les en-têtes servis par Netlify sur le site déployé, les
photos servies depuis Airtable sous la CSP en ligne, le test de dépôt complet sur la vraie
base (fiche jetable à créer puis supprimer après la mise en ligne, voir le brief).

## Lot 8 : la carte des amis (v5, 20/12/2026)

Fait :
- **Fond** : `scripts/carte.mjs` (lancé par `prebuild`, ou `npm run carte`) lit
  `scripts/continents-110m.geojson` (Natural Earth 110m, domaine public, 28 Ko, jamais servi)
  et écrit `src/assets/carte-points.json` (tracé de 2 571 points, 15 Ko) et
  `public/carte-trame.svg` (même trame à 5 %, fond de l'encart Officience). Grille de 1,6°,
  cadre −12° à 142° de longitude, −14° à 58° de latitude, projection équirectangulaire
  (5 unités par degré, viewBox 770 × 360). Chaque point de terre est un trait de longueur nulle
  à bouts ronds dans un seul `<path>` : c'est ce qui tient le SVG sous 30 Ko.
  `scripts/extraire-continents.mjs` a produit le GeoJSON depuis le paquet `world-atlas`
  (devDependency, avec `topojson-client`) ; il ne sert qu'à le refaire.
- **Composant `CarteAmis.astro`** (accueil, à la place du banc ; `/portes/<slug>` avec la
  propriété `porte`) : SVG `role="img"` avec `aria-label`, arcs Paris → Hanoï → Singapour →
  Jakarta en pointillé animé (24 s), trait court Hanoï – Hô Chi Minh-Ville, points vivants
  pulsants (7 à 11 s, Paris 25 % plus lent), points d'amorce gris, étiquettes fixes, légende
  textuelle sous la carte. Écran large : un lien transparent de 24 px posé sur chaque point
  (page de la personne), bulle « Prénom Nom · métier » au survol et au focus (le seul script).
  Téléphone (≤ 560 px) : pleine largeur, 160 à 190 px de haut, trois étiquettes (Paris,
  Vietnam, Jakarta), pas de liens. Mouvements réduits : ni pulsation ni pointillé.
- **Calcul** (`src/lib/carte.ts`) : une entrée par fiche affichée et par lieu cartographiable ;
  grappe déterministe (angle = rang × 137°, rayon 6 à 14 unités) ; amorces ; légende.
- **Palette d'accent** (`ACCENTS`, `theme.ts`) : six teintes fermées, partout où l'accent sert.
- **Lieu `Singapour`** ajouté à `LIEUX` (et traduit dans les listes).
- Textes de la carte et noms des villes dans les quatre dictionnaires (16 clés).

### La table des lieux (`src/lib/theme.ts`)

| « Où j'interviens » | Point(s) sur la carte |
|---|---|
| Paris et Île-de-France | Paris (48.86, 2.35) |
| France | Paris ; Lyon (45.76, 4.84) si la personne a aussi « Paris et Île-de-France » |
| Vietnam | Hanoï (21.03, 105.85) ou Hô Chi Minh-Ville (10.78, 106.70), en alternance |
| Indonésie | Jakarta (-6.21, 106.85) |
| Singapour | Singapour (1.35, 103.82) |
| À distance | aucun point, compté dans la légende |
| Autre | aucun point |

**Ajouter une ville** : 1) une entrée dans `VILLES` (`theme.ts`) avec ses coordonnées ;
2) la rattacher à un libellé dans `LIEUX_COORD` (et ajouter le libellé à `LIEUX`, à
l'identique du choix Airtable) ; 3) une étiquette dans `ETIQUETTES` (`src/lib/carte.ts`) et une
clé `ville.<nom>` dans les quatre dictionnaires ; 4) si la ville sort du cadre, élargir
`LON_MIN`/`LON_MAX`/`LAT_MIN`/`LAT_MAX` dans `scripts/carte.mjs` **et** `src/lib/carte.ts`, puis
`npm run carte`.

Vérifié en local (mode démo, 13 fiches) : carte affichée en fr, en, vi, id ; points placés par
lieu, grappes stables d'un affichage à l'autre ; légende et `aria-label` justes ; bulle au survol ;
page d'une porte filtrée avec sa ville cerclée, amorce sur une porte sans fiche ; téléphone 375 px
sans débordement, trois étiquettes visibles ; règles de mouvements réduits présentes ; aucune
erreur de la console liée à la carte. Poids du SVG construit : 17,1 Ko pour 1 point, 131 octets
par point de plus (environ 100 personnes sous 30 Ko). Lighthouse (serveur de dev) :
accessibilité 100 et bonnes pratiques 100 sur `/` et `/vi/`. `npm run build` passe.

Décisions prises :
- **Pas de liens dans le SVG** : un `role="img"` rend ses enfants muets pour les lecteurs
  d'écran. Les liens sont donc des éléments HTML posés au-dessus du dessin.
- **Teintes** : terre cuite 45 → 43 %, sauge 45 → 38 %, cuivre 42 → 38 % de luminosité, pour
  que le texte blanc et l'étiquette sur fond clair dépassent 4,5:1. La teinte vient d'un hachage
  de l'e-mail (stable quand d'autres personnes arrivent), pas du rang.
- **Officience · Vietnam** est placée à Hô Chi Minh-Ville (`villeDePorte` dans `carte.ts`).
- **Légende « à Paris »** : compte les personnes « Paris et Île-de-France » ou « France ».
  « à Singapour » n'apparaît que si quelqu'un y est.
- **Cadrage téléphone** : de −5° à 125° de longitude plutôt que 0°, pour que la grappe de
  Paris ne touche pas le bord.
- **Points vivants** : 17 unités de diamètre (environ 11 px sur écran large, 10 px sur
  téléphone) plutôt que deux tailles distinctes.
- Journal : entrée v5 ajoutée dans `src/content/journal.md`.

Non vérifié (impossible en local) : la carte avec les vraies fiches d'Airtable, Lighthouse sur
le site déployé.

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
9. **Netlify, variables** : poser `ADMIN_KEY` (longue, tirée au hasard, 16 caractères au moins),
   `RELECTURE_DOC_URL` (adresse https du document) et `AIRTABLE_RELECTEURS_TABLE`
   (`tblWc63o8dMJTDqRU`, déjà la valeur par défaut). Activer la notification « Deploy failed ».
10. **Document de relecture** : créer le Google Doc, y coller les chaînes de `src/i18n/en.ts`,
    `vi.ts`, `id.ts` et le tableau « Traductions à relire » ci-dessus.
11. **Relecteurs** : à chaque notification, ouvrir le document à la personne puis cocher « Accès
    au document donné » dans la table Relecteurs (son prénom s'affiche alors sur `/coulisses`).
12. **Après la mise en ligne** : ouvrir `/coulisses` et vérifier que les lectures se comptent
    (Netlify Blobs) et que « version en ligne » affiche un identifiant ; corriger la date de la
    v4 dans `src/content/journal.md` si besoin ; mesurer Lighthouse sur le site déployé.
13. **Référencement** : les pages portent `noindex, nofollow`. À retirer dans
    `src/layouts/Base.astro` le jour où le Vivier doit être trouvé par les moteurs de recherche.

À faire **après la mise en ligne du lot 7** (brief v5) :
14. Pousser, puis vérifier dans la console du navigateur sur le site en ligne qu'aucune
    ressource n'est bloquée par la CSP. Test de dépôt complet avec une fiche jetable
    (Corinne et Valérie prévenues), puis suppression de la fiche.

À faire **avant de mettre le lot 8 en ligne** :
15. **Airtable, champ « Où j'interviens »** (table Amis du 47) : ajouter le choix `Singapour`,
    orthographié ainsi.
16. Après la mise en ligne : montrer l'accueil à Corinne, Valérie et Duc et recueillir leurs
    retours sur la carte.
