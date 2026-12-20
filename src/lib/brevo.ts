/**
 * Envoi d'e-mails par Brevo (API transactionnelle) : SERVEUR UNIQUEMENT.
 * Texte et HTML simples, sans image, lien en clair.
 *
 * Sans BREVO_API_KEY : rien ne part, le message est écrit dans la console.
 * Si en plus la base est en mode démo, le dernier lien est gardé en mémoire pour
 * être affiché à l'écran (test en local). Avec une vraie base, le lien n'est jamais
 * affiché : il ne voyage que par e-mail.
 */
import { env } from './env';
import { hasAirtable } from './airtable';
import { esc } from '../i18n';

export interface Message {
  a: { email: string; nom?: string }[];
  objet: string;
  /** Paragraphes de texte ; un paragraphe qui est une adresse http(s) devient un lien. */
  paragraphes: string[];
}

export function hasBrevo(): boolean {
  return Boolean(env('BREVO_API_KEY') && env('BREVO_SENDER_EMAIL'));
}
/** Vrai quand ni la base ni l'e-mail ne sont branchés : le lien peut s'afficher à l'écran. */
export function demoComplete(): boolean {
  return !hasAirtable() && !hasBrevo();
}

interface Memo { objet: string; a: string; lien: string | null; at: number }
function memo(): { dernier?: Memo } {
  const g = globalThis as unknown as { __vivierMail?: { dernier?: Memo } };
  if (!g.__vivierMail) g.__vivierMail = {};
  return g.__vivierMail;
}
/** Dernier lien « envoyé » en mode démo complet (moins de 2 minutes), sinon null. */
export function dernierLienDemo(): string | null {
  if (!demoComplete()) return null;
  const d = memo().dernier;
  return d && d.lien && Date.now() - d.at < 120_000 ? d.lien : null;
}

const estLien = (p: string) => /^https?:\/\/\S+$/.test(p);

export async function envoyer(m: Message): Promise<boolean> {
  const destinataires = m.a.filter((d) => d.email);
  if (!destinataires.length) return false;
  const texte = m.paragraphes.join('\n\n');

  if (!hasBrevo()) {
    console.info(
      '[e-mail non envoyé : BREVO_API_KEY absente]\n' +
        'À : ' + destinataires.map((d) => d.email).join(', ') + '\n' +
        'Objet : ' + m.objet + '\n\n' + texte + '\n',
    );
    if (demoComplete()) {
      memo().dernier = {
        objet: m.objet,
        a: destinataires[0].email,
        lien: m.paragraphes.find(estLien) ?? null,
        at: Date.now(),
      };
    }
    return false;
  }

  const html = m.paragraphes
    .map((p) =>
      estLien(p)
        ? '<p><a href="' + esc(p) + '">' + esc(p) + '</a></p>'
        : '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>',
    )
    .join('\n');
  const replyTo = env('REPLY_TO_EMAIL');
  try {
    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': env('BREVO_API_KEY') ?? '', 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        sender: { email: env('BREVO_SENDER_EMAIL'), name: env('BREVO_SENDER_NAME') ?? 'Le Vivier du 47' },
        to: destinataires.map((d) => (d.nom ? { email: d.email, name: d.nom } : { email: d.email })),
        ...(replyTo ? { replyTo: { email: replyTo } } : {}),
        subject: m.objet,
        textContent: texte,
        htmlContent: '<html><body style="font-family:sans-serif;font-size:16px;line-height:1.5;color:#253543">' + html + '</body></html>',
      }),
    });
    if (!res.ok) {
      console.error('[brevo] envoi refusé :', res.status, (await res.text().catch(() => '')).slice(0, 300));
      return false;
    }
    return true;
  } catch (err) {
    console.error('[brevo] envoi échoué :', err);
    return false;
  }
}
