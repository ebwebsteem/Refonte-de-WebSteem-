import type { Schema, Struct } from '@strapi/strapi';

export interface ProjetFait extends Struct.ComponentSchema {
  collectionName: 'components_projet_faits';
  info: {
    displayName: 'Ligne de la fiche';
  };
  attributes: {
    adresse: Schema.Attribute.String;
    nom: Schema.Attribute.String & Schema.Attribute.Required;
    valeur: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedEncadre extends Struct.ComponentSchema {
  collectionName: 'components_shared_encadres';
  info: {
    displayName: 'Encadr\u00E9';
  };
  attributes: {
    lien: Schema.Attribute.Component<'shared.lien', false>;
    texte: Schema.Attribute.Text;
    titre: Schema.Attribute.String;
  };
}

export interface SharedLien extends Struct.ComponentSchema {
  collectionName: 'components_shared_liens';
  info: {
    displayName: 'Lien';
  };
  attributes: {
    adresse: Schema.Attribute.String;
    texte: Schema.Attribute.String;
  };
}

export interface SharedPoint extends Struct.ComponentSchema {
  collectionName: 'components_shared_points';
  info: {
    displayName: 'Point';
  };
  attributes: {
    texte: Schema.Attribute.Text;
    titre: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'SEO';
    icon: 'earth';
  };
  attributes: {
    canonicalUrl: Schema.Attribute.String;
    masquer: Schema.Attribute.Boolean;
    metaDescription: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
      }>;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'projet.fait': ProjetFait;
      'shared.encadre': SharedEncadre;
      'shared.lien': SharedLien;
      'shared.point': SharedPoint;
      'shared.seo': SharedSeo;
    }
  }
}
