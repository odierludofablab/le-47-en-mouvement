import type { APIRoute } from 'astro';
import {
  trouverAmiParEmail, trouverAmiParCle, creerFiche, majFiche, preparerLien, demandeRecente,
  retirerFiche, remettreFiche, getCanauxVisibles,
} from '../../lib/donnees';
import { envoyerLien, envoyerBienvenue, notifierFiche, siteUrl } from '../../lib/emails';
import { isBot, str } from '../../lib/validation';
import { lireFiche } from '../../lib/formulaire';
import { sousLaLimite, ipDe } from '../../lib/limite';
import { localeDuFormulaire, vers } from '../../lib/reponses';

export const prerender = false;

/**
 * POST /api/fiche        : première visite. E-mail inconnu → la fiche est créée avec sa clé.
 *                          E-mail connu → AUCUNE écriture, le lien personnel part par e-mail.
 * POST /api/fiche?k=<clé> : la personne modifie sa propre fiche (champ `action` :
 *                          enregistrer · retirer · remettre · nouveau-lien).
 */
export const POST: APIRoute = async (ctx) => {
  const k = ctx.url.searchParams.get('k');
  let form: FormData;
  try {
    form = await ctx.request.formData();
  } catch {
    return vers(k ? '/ma-fiche' : '/commencer', 'fr', { k: k ?? undefined, error: 'format' });
  }
  const locale = localeDuFormulaire(form);

  // ── Avec la clé : modification de sa propre fiche ───────────────────
  if (k !== null) {
    try {
      const ami = await trouverAmiParCle(k);
      if (!ami) return vers('/ma-fiche', locale, { k });
      const action = str(form.get('action'), 20) || 'enregistrer';

      if (action === 'retirer') {
        await retirerFiche(ami);
        return vers('/ma-fiche', locale, { k, ok: 'retire' });
      }
      if (action === 'remettre') {
        await remettreFiche(ami);
        return vers('/ma-fiche', locale, { k, ok: 'remis' });
      }
      if (action === 'nouveau-lien') {
        if (!sousLaLimite('lien:' + ipDe(ctx), 5, 3_600_000)) return vers('/ma-fiche', locale, { k, error: 'trop' });
        const cle = await preparerLien(ami, true);
        await envoyerLien({ prenom: ami.prenom, nomComplet: ami.nomComplet, email: ami.emailPrive }, cle, locale, ctx.request);
        return vers('/modifier', locale, { envoye: 'nouveau' });
      }

      const visibles = (await getCanauxVisibles()).map((c) => c.id);
      const lu = lireFiche(form, visibles);
      // L'e-mail de la fiche ne change pas par ce formulaire.
      if (!lu.fiche.prenom || !lu.fiche.nom) return vers('/ma-fiche', locale, { k, error: 'champs' });
      // Les portes choisies qui ne sont pas proposées dans le formulaire sont conservées.
      lu.fiche.portes = [...lu.fiche.portes, ...ami.portesIds.filter((id) => !visibles.includes(id))];
      await majFiche(ami, lu.fiche);
      return vers('/ma-fiche', locale, { k, ok: 'enregistre' });
    } catch (err) {
      console.error('[fiche] modification échouée :', err);
      return vers('/ma-fiche', locale, { k, error: 'serveur' });
    }
  }

  // ── Sans clé : première visite ──────────────────────────────────────
  if (isBot(form)) return vers('/modifier', locale, { envoye: '1' });
  const lu = lireFiche(form, (await getCanauxVisibles()).map((c) => c.id));
  if (!lu.ok) return vers('/commencer', locale, { error: 'champs' });
  if (!lu.rgpd) return vers('/commencer', locale, { error: 'rgpd' });
  if (!sousLaLimite('fiche:' + ipDe(ctx), 10, 3_600_000)) return vers('/commencer', locale, { error: 'trop' });

  try {
    const existante = await trouverAmiParEmail(lu.fiche.email);
    if (existante) {
      // Une fiche, un e-mail : on n'écrit rien dans la fiche, on renvoie le lien.
      if (!demandeRecente(existante)) {
        const cle = await preparerLien(existante);
        await envoyerLien(
          { prenom: existante.prenom, nomComplet: existante.nomComplet, email: existante.emailPrive },
          cle, locale, ctx.request,
        );
      }
      return vers('/modifier', locale, { envoye: 'connue' });
    }

    const ami = await creerFiche(lu.fiche);
    await envoyerBienvenue({ prenom: ami.prenom, nomComplet: ami.nomComplet, email: ami.emailPrive }, ami.cle, locale, ctx.request);
    await notifierFiche(ami, siteUrl(ctx.request) + '/membres#' + ami.id);
    return vers('/mes-offres/nouvelle', locale, { k: ami.cle, bienvenue: '1' });
  } catch (err) {
    console.error('[fiche] création échouée :', err);
    return vers('/commencer', locale, { error: 'serveur' });
  }
};
