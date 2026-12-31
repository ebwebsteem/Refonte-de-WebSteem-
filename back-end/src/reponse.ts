import type { Core } from '@strapi/strapi';
import { errors } from '@strapi/utils';
import type { Context } from 'koa';
import { codeErreur, envoieCourriel } from './courriel';

const DEMANDE = 'api::demande.demande';
const MODIFIER = 'plugin::content-manager.explorer.update';

type Saisie = { reponse?: string | null; notes?: string | null; statut?: 'À traiter' | 'En cours' | 'Terminée' };

/**
 * Le bouton « Envoyer la réponse » (voir admin/EnvoyerReponse.tsx).
 *
 * Enregistre le texte affiché, puis l'envoie. L'enregistrement passe en
 * premier : si l'e-mail ne part pas, le texte est gardé.
 */
async function envoieReponse(strapi: Core.Strapi, ctx: Context) {
  const { documentId } = ctx.params;
  const demande = await strapi.documents(DEMANDE).findOne({ documentId });
  if (!demande?.email) throw new errors.NotFoundError('Cette demande n’existe plus, ou n’a pas d’adresse e-mail.');

  // Les droits du compte sur cette fiche, puis champ par champ
  const droits = strapi
    .plugin('content-manager')
    .service('permission-checker')
    .create({ userAbility: ctx.state.userAbility, model: DEMANDE });
  if (droits.cannot.update(demande)) throw new errors.ForbiddenError('Votre compte ne peut pas modifier cette demande.');

  const { reponse, notes, statut } = (ctx.request.body ?? {}) as Saisie;
  if (typeof reponse !== 'string' || !reponse.trim()) {
    throw new errors.ValidationError('Écrivez votre réponse avant de l’envoyer.');
  }
  const permis: Saisie = await droits.sanitizeUpdateInput(demande)({ reponse, notes, statut });
  if (permis.reponse !== reponse) throw new errors.ForbiddenError('Votre compte ne peut pas répondre aux demandes.');

  const enregistre = (data: object) =>
    strapi.documents(DEMANDE).update({ documentId, data: { ...data, updatedBy: ctx.state.user.id } as never });

  await enregistre({ reponse, ...('notes' in permis && { notes: permis.notes }) });

  try {
    await envoieCourriel(strapi, { a: demande.email, objet: 'Votre demande à WebSteem', texte: reponse });
  } catch (erreur) {
    strapi.log.warn(`Réponse à une demande non envoyée (${codeErreur(erreur)})`);
    throw new errors.ApplicationError(
      'La réponse n’est pas partie : la messagerie n’a pas répondu ou n’est pas réglée. Votre texte est gardé.',
    );
  }

  const choisi = permis.statut ?? demande.statut;
  await enregistre({
    statut: choisi === 'À traiter' ? 'En cours' : choisi,
    // La date du premier envoi : elle est rappelée avant d'écrire une deuxième fois
    reponseEnvoyeeLe: demande.reponseEnvoyeeLe ?? new Date(),
  });
  ctx.body = { data: { envoyee: true } };
}

/** Une route d'administration : le jeton du site ne l'ouvre pas, un compte sans droit non plus. */
export function routeReponse(strapi: Core.Strapi) {
  strapi.server.routes({
    type: 'admin',
    routes: [
      {
        method: 'POST',
        path: '/admin/demandes/:documentId/reponse',
        handler: (ctx: Context) => envoieReponse(strapi, ctx),
        info: {},
        config: {
          auth: { scope: [], strategies: ['admin'] },
          policies: [
            'admin::isAuthenticatedAdmin',
            { name: 'admin::hasPermissions', config: { actions: [[MODIFIER, DEMANDE]] } },
          ],
        },
      },
    ],
  } as never);
}
