import type { Core } from '@strapi/strapi';
import { controleAdresses } from './pages';
import { routeReponse } from './reponse';

export default {
  /** Avant l'initialisation de Strapi : ajustements de ses propres types de contenu. */
  register({ strapi }: { strapi: Core.Strapi }) {
    // Le site n'a pas de comptes visiteurs : « User » n'a rien à faire parmi les contenus…
    const visiteurs = strapi.contentType('plugin::users-permissions.user');
    visiteurs.pluginOptions = {
      ...visiteurs.pluginOptions,
      'content-manager': { visible: false },
    };
    // … et personne ne peut s'inscrire ni se connecter par l'API. Pour rouvrir : voir README.md
    Object.assign(strapi.plugin('users-permissions').routes, { 'content-api': { type: 'content-api', routes: [] } });

    controleAdresses(strapi);
    routeReponse(strapi);
  },

  bootstrap() {},
};
