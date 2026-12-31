import type { Core } from '@strapi/strapi';

/** Sans ces réglages (back-end/.env), aucun e-mail ne part. */
const REGLAGES = ['SMTP_HOST', 'SMTP_FROM', 'DEMANDES_EMAIL'] as const;

type Courriel = {
  /** Absent : l'agence */
  a?: string;
  /** À qui « Répondre » écrit. Absent : l'agence */
  repondreA?: string;
  objet: string;
  texte: string;
};

/** Le nom de l'erreur, sans son message : il peut contenir une adresse e-mail. */
export function codeErreur(erreur: unknown) {
  const { code, name } = (erreur ?? {}) as { code?: string; name?: string };
  return code ?? name ?? 'erreur inconnue';
}

/** Envoie un e-mail en texte simple. L'échec est une erreur, à traiter par qui appelle. */
export async function envoieCourriel(strapi: Core.Strapi, { a, repondreA, objet, texte }: Courriel) {
  const manquants = REGLAGES.filter((nom) => !process.env[nom]);
  if (manquants.length > 0) {
    throw Object.assign(new Error('E-mail non réglé'), { code: `à régler dans .env : ${manquants.join(', ')}` });
  }

  const agence = process.env.DEMANDES_EMAIL;
  await strapi.plugin('email').service('email').send({
    to: a ?? agence,
    replyTo: repondreA ?? agence,
    subject: objet,
    text: texte,
    // Vide, et non absent : sinon le texte du visiteur partirait aussi en HTML, avec ses balises
    html: '',
  });
}
