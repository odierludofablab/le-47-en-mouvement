import type { APIRoute } from 'astro';
import { trouverAmiParEmail, preparerLien, demandeRecente } from '../../lib/donnees';
import { envoyerLien } from '../../lib/emails';
import { isBot, isEmail, str } from '../../lib/validation';
import { sousLaLimite, ipDe } from '../../lib/limite';
import { localeDuFormulaire, vers } from '../../lib/reponses';

export const prerender = false;

/**
 * POST /api/lien : « Recevoir mon lien ».
 * La réponse est la même que l'adresse existe ou non (pas d'énumération d'adresses).
 * Limites : une demande par adresse toutes les 10 minutes, 5 par adresse IP et par heure.
 */
export const POST: APIRoute = async (ctx) => {
  let form: FormData;
  try {
    form = await ctx.request.formData();
  } catch {
    return vers('/modifier', 'fr', { error: 'format' });
  }
  const locale = localeDuFormulaire(form);
  if (isBot(form)) return vers('/modifier', locale, { envoye: '1' });

  const email = str(form.get('email'), 254).toLowerCase();
  if (!isEmail(email)) return vers('/modifier', locale, { error: 'champs' });
  if (!sousLaLimite('lien:' + ipDe(ctx), 5, 3_600_000)) return vers('/modifier', locale, { error: 'trop' });

  try {
    const ami = await trouverAmiParEmail(email);
    if (ami && !demandeRecente(ami)) {
      const cle = await preparerLien(ami);
      await envoyerLien({ prenom: ami.prenom, nomComplet: ami.nomComplet, email: ami.emailPrive }, cle, locale, ctx.request);
    }
  } catch (err) {
    // Même réponse en cas de panne : on ne révèle rien, la panne est dans les journaux.
    console.error('[lien] demande échouée :', err);
  }
  return vers('/modifier', locale, { envoye: '1' });
};
