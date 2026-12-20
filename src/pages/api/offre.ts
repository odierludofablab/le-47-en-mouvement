import type { APIRoute } from 'astro';
import { trouverAmiParCle, creerOffre, majOffre, afficherOffre } from '../../lib/donnees';
import { notifierOffre, siteUrl } from '../../lib/emails';
import { estIdRec } from '../../lib/airtable';
import { str } from '../../lib/validation';
import { lireOffreForm } from '../../lib/formulaire';
import { localeDuFormulaire, vers } from '../../lib/reponses';

export const prerender = false;

/**
 * POST /api/offre?k=<clé> : la personne dépose ou reprend une de ses offres.
 * Sans champ `id` : création, visible aussitôt (publication directe, personne ne valide).
 * Avec `id` : le serveur vérifie que l'offre appartient à la fiche de la clé.
 * Champ `action` : enregistrer · retirer · remettre.
 */
export const POST: APIRoute = async (ctx) => {
  const k = ctx.url.searchParams.get('k') ?? '';
  let form: FormData;
  try {
    form = await ctx.request.formData();
  } catch {
    return vers('/ma-fiche', 'fr', { k, error: 'format' });
  }
  const locale = localeDuFormulaire(form);
  const id = str(form.get('id'), 30);
  const action = str(form.get('action'), 20) || 'enregistrer';

  try {
    const ami = await trouverAmiParCle(k);
    if (!ami) return vers('/ma-fiche', locale, { k });
    if (id && !estIdRec(id)) return vers('/ma-fiche', locale, { k, error: 'offre' });

    if (action === 'retirer' || action === 'remettre') {
      const fait = await afficherOffre(ami, id, action === 'remettre');
      if (!fait) return vers('/ma-fiche', locale, { k, error: 'offre' });
      return vers('/ma-fiche', locale, { k, ok: action === 'remettre' ? 'offreRemise' : 'offreRetiree' });
    }

    const { fields, titre } = lireOffreForm(form);
    if (!titre) return vers(id ? '/mes-offres/' + id : '/mes-offres/nouvelle', locale, { k, error: 'titre' });

    if (id) {
      const fait = await majOffre(ami, id, fields);
      if (!fait) return vers('/ma-fiche', locale, { k, error: 'offre' });
      return vers('/ma-fiche', locale, { k, ok: 'offreMaj', o: id });
    }

    const offre = await creerOffre(ami, fields);
    await notifierOffre(offre, ami.nomComplet, siteUrl(ctx.request) + '/offres/' + offre.id);
    return vers('/ma-fiche', locale, { k, ok: 'offre', o: offre.id });
  } catch (err) {
    console.error('[offre] écriture échouée :', err);
    return vers('/ma-fiche', locale, { k, error: 'serveur' });
  }
};
