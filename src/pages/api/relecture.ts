import type { APIRoute } from 'astro';
import { lister, creer, echapper, lienAirtable } from '../../lib/airtable';
import { envoyer } from '../../lib/brevo';
import { env } from '../../lib/env';
import { isBot, isEmail, str } from '../../lib/validation';
import { sousLaLimite, ipDe } from '../../lib/limite';
import { localeDuFormulaire, vers } from '../../lib/reponses';
import { LANGUES_RELUES } from '../../lib/theme';
import { t } from '../../i18n';

export const prerender = false;

/**
 * POST /api/relecture : « Vous lisez l'une de ces langues ? ».
 * Écrit dans la table Relecteurs, envoie le lien du document à la personne et prévient
 * les mainteneurs. Une adresse déjà inscrite n'est pas réécrite : le lien repart, c'est tout.
 * La réponse est la même que l'adresse soit déjà inscrite ou non.
 */
export const POST: APIRoute = async (ctx) => {
  const retour = '/coulisses';
  let form: FormData;
  try {
    form = await ctx.request.formData();
  } catch {
    return vers(retour, 'fr', { error: 'format' });
  }
  const locale = localeDuFormulaire(form);
  const merci = () => vers(retour, locale, { relecture: 'ok' });
  if (isBot(form)) return merci();

  const email = str(form.get('email'), 254).toLowerCase();
  const prenom = str(form.get('prenom'), 80);
  // Seules les valeurs de la liste sont écrites.
  const permises: readonly string[] = LANGUES_RELUES;
  const langues = form.getAll('langues').filter((v): v is string => typeof v === 'string' && permises.includes(v));
  if (!isEmail(email) || !prenom || !langues.length || form.get('consentement') !== 'on') {
    return vers(retour, locale, { error: 'champs' });
  }
  if (!sousLaLimite('relecture:' + ipDe(ctx), 5, 3_600_000)) return vers(retour, locale, { error: 'trop' });

  try {
    const deja = await lister('relecteurs', {
      formule: 'LOWER({Email})="' + echapper(email) + '"',
      filtre: (r) => String(r.fields['Email'] ?? '').toLowerCase() === email,
    });
    const rec =
      deja[0] ??
      (await creer('relecteurs', {
        Email: email,
        'Prénom': prenom,
        'Langues relues': langues,
        Date: new Date().toISOString().slice(0, 10),
      }));

    const doc = env('RELECTURE_DOC_URL');
    const avecDoc = Boolean(doc && /^https:\/\//.test(doc));
    await envoyer({
      a: [{ email, nom: prenom }],
      objet: t('email.relecture.objet', locale),
      paragraphes: [
        t('email.bonjour', locale, { prenom }),
        ...(avecDoc
          ? [t('email.relecture.corps1', locale), doc as string, t('email.relecture.corps2', locale)]
          : [t('email.relecture.sansDoc', locale)]),
        t('email.signature', locale),
      ],
    });

    // Notification aux mainteneurs : toujours en français, une seule fois par personne.
    const a = (env('MAINTAINERS_EMAILS') ?? '')
      .split(',')
      .map((e) => e.trim())
      .filter(Boolean)
      .map((e) => ({ email: e }));
    if (a.length && !deja[0]) {
      await envoyer({
        a,
        objet: 'Vivier · relecture : ' + prenom + ' (' + langues.join(', ') + ')',
        paragraphes: [
          'Une personne propose de relire les traductions du Vivier du 47.',
          'Prénom : ' + prenom + '\nE-mail : ' + email + '\nLangues : ' + langues.join(', '),
          "À faire : lui ouvrir le document de relecture, puis cocher « Accès au document donné » dans Airtable. Son prénom s'affiche alors sur /coulisses.",
          lienAirtable('relecteurs', rec.id),
        ],
      });
    }
  } catch (err) {
    console.error('[relecture] inscription échouée :', err);
    return vers(retour, locale, { error: 'format' });
  }
  return merci();
};
