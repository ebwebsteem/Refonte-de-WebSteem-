import type { Core } from '@strapi/strapi';
import type { Context } from 'koa';

/**
 * Les deux seules actions ouvertes au site. Il n'y en a aucune pour lire :
 * les demandes sont des données personnelles, visibles dans l'administration seulement.
 */
export default ({ strapi }: { strapi: Core.Strapi }) => {
  const demandes = () => strapi.service('api::demande.demande');

  return {
    async cree(ctx: Context) {
      await demandes().cree(ctx.request.body);
      ctx.status = 201;
      ctx.body = { data: { enregistree: true } };
    },

    async ajouteCreneau(ctx: Context) {
      const ajoute = await demandes().ajouteCreneau(ctx.request.body);
      if (!ajoute) {
        ctx.status = 410;
        ctx.body = { data: null, error: { status: 410, message: 'Clé inconnue, déjà utilisée ou trop ancienne' } };
        return;
      }
      ctx.body = { data: { enregistree: true } };
    },
  };
};
