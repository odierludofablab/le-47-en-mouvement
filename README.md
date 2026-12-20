# Le Vivier du 47

Les offres et services des amis du 47, rassemblés au même endroit : chacun dépose sa fiche
et ses offres, elles sont en ligne tout de suite, et chacun revient les modifier quand il
veut avec son lien personnel.

- Site : https://le-vivier-47.netlify.app
- Journal de la version en cours : [HANDOFF.md](HANDOFF.md)
- Design et création : Ludofablab · Partenaire : ADNV

## Comment ça marche

- **Une fiche, un e-mail, une clé.** Pas de compte, pas de mot de passe. À la création de
  sa fiche, la personne reçoit par e-mail un lien personnel (`/ma-fiche?k=<clé>`). Ce lien
  ouvre sa fiche et ses offres. Il se redemande à tout moment sur `/modifier`.
- **Publication directe.** Une offre déposée est en ligne tout de suite. La modération se
  fait après, en décochant une case dans Airtable ; rien n'est jamais supprimé.
- **Les portes d'entrée.** Un collectif peut présenter certaines offres sur son propre
  site, à partir du flux JSON public, après un partage d'intention et avec l'accord des
  personnes (`/portes`).

## Adresses

| Adresse | Rôle |
|---|---|
| `/` | Accueil |
| `/amis` | Les amis du 47 |
| `/offres` | Les offres et services |
| `/commencer` | Créer sa fiche (2 minutes, sans compte) |
| `/modifier` | Recevoir son lien personnel par e-mail |
| `/ma-fiche?k=` | Sa fiche et ses offres |
| `/mes-offres/nouvelle?k=`, `/mes-offres/<id>?k=` | Déposer ou modifier une offre |
| `/intentions` | Les partages d'intention |
| `/portes` | Les portes d'entrée et le flux de données |
| `/api/offres.json`, `/api/amis.json` | Flux public, lecture seule, `?porte=<slug>` |
| `/api/photo/<id>` | Portrait d'une personne (redirection vers Airtable) |
| `/coulisses` | Comment vit l'outil : chiffres, lectures, traductions, journal, santé |
| `/api/relecture` | Inscription d'une personne qui relit les traductions |
| `/api/export.csv?k=<ADMIN_KEY>` | Export des fiches et des offres, sans les clés de modification |
| `/en/…`, `/vi/…`, `/id/…` | Les mêmes pages en anglais, vietnamien, indonésien |

Les anciennes adresses (`/membres`, `/canaux`, `/proposer`, `/rejoindre`,
`/api/membres.json`) redirigent en 301 (`astro.config.mjs`).

## Architecture

- **Astro 4**, sortie `hybrid`, adaptateur **Netlify**. Les pages qui lisent la base sont
  rendues à la demande (`export const prerender = false`).
- **Airtable** : base `appjrK77qMEmaqHZm`, lue et écrite côté serveur uniquement.
- **Brevo** : e-mails transactionnels (lien personnel, bienvenue, notifications).

```
src/lib/airtable.ts    accès bas niveau à la base, et jeu de démonstration en mémoire
src/lib/donnees.ts     lectures et écritures métier (fiches, offres, portes, intentions)
src/lib/amis.ts        une fiche : champs publics (liste blanche) et champs privés
src/lib/offres.ts      une offre
src/lib/flux.ts        ce que le flux JSON public contient, champ par champ
src/lib/theme.ts       listes de choix : toute valeur écrite est vérifiée contre elles
src/lib/formulaire.ts  lecture et contrôle des formulaires
src/lib/cle.ts         clé de modification (32 caractères tirés au hasard)
src/lib/brevo.ts       envoi des e-mails ; src/lib/emails.ts : leurs textes
src/lib/usage.ts       compteurs d'usage (Netlify Blobs) : jour, page, langue, rien d'autre
src/lib/magasin.ts     accès à Netlify Blobs, sans jamais bloquer une page
src/i18n/              dictionnaires des textes visibles (fr, en, vi, id) et libellés des listes
src/content/journal.md le journal affiché sur /coulisses
src/pages/api/         fiche, offre, lien, flux JSON, photo, relecture, export
```

## Données

| Table Airtable | Rôle | Règle de visibilité |
|---|---|---|
| Amis du 47 | une fiche par personne | `Fiche visible sur le site` |
| Offres 47 | les offres, liées à une fiche par `Prestataire` | `Visible` |
| Partages d'intention | qui souhaite reprendre quelles offres | `Visible sur le site` |
| Canaux | les portes d'entrée | `Visible sur le site` |
| Relecteurs | relecture des traductions | jamais publiée |

Le flux public ne contient jamais la clé de modification, ni un e-mail sans « Email
visible », ni une fiche ou une offre non visible. Le code ne supprime et ne renomme aucun
champ. La liste des champs hérités que le code ne lit plus est dans [HANDOFF.md](HANDOFF.md).

## Variables d'environnement

Voir [.env.example](.env.example). Les secrets (`AIRTABLE_TOKEN`, `BREVO_API_KEY`,
`ADMIN_KEY`) vivent uniquement dans Netlify, côté serveur.

## Développer

```bash
npm install
npm run dev      # http://localhost:4321
npm run build
```

Sans `AIRTABLE_TOKEN`, le site tourne en **mode démonstration** : trois fiches d'exemple en
mémoire, en lecture et en écriture, rien n'est envoyé à Airtable. Sans `BREVO_API_KEY`,
aucun e-mail ne part : le message est écrit dans la console (et le lien personnel s'affiche
à l'écran tant qu'Airtable n'est pas branché non plus).
