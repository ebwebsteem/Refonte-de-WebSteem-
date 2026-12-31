/// <reference types="vite/client" />
import type { ContentManagerPlugin, DocumentActionComponent } from '@strapi/content-manager/strapi-admin';
import type { StrapiApp } from '@strapi/strapi/admin';
import { colonneCreneau } from './colonneCreneau';
import { EnvoyerReponse } from './EnvoyerReponse';
import { lienDemandes } from './lienDemandes';
import fleche from './logos/fleche.svg';
import websteem from './logos/websteem.svg';

/** Le bouton des demandes vient juste après « Enregistrer ». */
function apresEnregistrer(actions: DocumentActionComponent[]) {
  const rang = actions.findIndex(({ type }) => type === 'update') + 1;
  return [...actions.slice(0, rang), EnvoyerReponse, ...actions.slice(rang)];
}

/** L'icône de l'onglet : Strapi n'a pas de réglage pour elle. */
function poseIconeOnglet() {
  const icone = document.createElement('link');
  icone.rel = 'icon';
  icone.type = 'image/svg+xml';
  icone.href = fleche;
  document.head.append(icone);
}

export default {
  config: {
    locales: ['fr'],
    auth: { logo: websteem },
    menu: { logo: fleche },
  },
  register(app: StrapiApp) {
    app.addMenuLink(lienDemandes);
  },
  bootstrap(app: StrapiApp) {
    poseIconeOnglet();
    const { apis } = app.getPlugin('content-manager') as unknown as ContentManagerPlugin['config'];
    apis.addDocumentAction(apresEnregistrer);
    app.registerHook('Admin/CM/pages/ListView/inject-column-in-table', colonneCreneau);
  },
};
