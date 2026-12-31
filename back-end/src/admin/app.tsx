import type { ContentManagerPlugin, DocumentActionComponent } from '@strapi/content-manager/strapi-admin';
import type { StrapiApp } from '@strapi/strapi/admin';
import { colonneCreneau } from './colonneCreneau';
import { EnvoyerReponse } from './EnvoyerReponse';
import { lienDemandes } from './lienDemandes';

/** Le bouton des demandes vient juste après « Enregistrer ». */
function apresEnregistrer(actions: DocumentActionComponent[]) {
  const rang = actions.findIndex(({ type }) => type === 'update') + 1;
  return [...actions.slice(0, rang), EnvoyerReponse, ...actions.slice(rang)];
}

export default {
  config: {
    locales: ['fr'],
  },
  register(app: StrapiApp) {
    app.addMenuLink(lienDemandes);
  },
  bootstrap(app: StrapiApp) {
    const { apis } = app.getPlugin('content-manager') as unknown as ContentManagerPlugin['config'];
    apis.addDocumentAction(apresEnregistrer);
    app.registerHook('Admin/CM/pages/ListView/inject-column-in-table', colonneCreneau);
  },
};
