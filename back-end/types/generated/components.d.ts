import type { Schema, Struct } from '@strapi/strapi';

export interface AccueilAvis extends Struct.ComponentSchema {
  collectionName: 'components_accueil_avis';
  info: {
    displayName: 'Avis';
  };
  attributes: {
    photo: Schema.Attribute.Media<'images'>;
    titre: Schema.Attribute.String;
  };
}

export interface AccueilBlog extends Struct.ComponentSchema {
  collectionName: 'components_accueil_blogs';
  info: {
    displayName: 'Blog';
  };
  attributes: {
    texteLien: Schema.Attribute.String;
    titre: Schema.Attribute.String;
  };
}

export interface AccueilCapCroissance extends Struct.ComponentSchema {
  collectionName: 'components_accueil_cap_croissances';
  info: {
    displayName: 'Cap Croissance';
  };
  attributes: {
    offre: Schema.Attribute.Relation<'oneToOne', 'api::offre.offre'>;
    texte: Schema.Attribute.Text;
    texteLien: Schema.Attribute.String;
    titre: Schema.Attribute.String;
  };
}

export interface AccueilEquipe extends Struct.ComponentSchema {
  collectionName: 'components_accueil_equipes';
  info: {
    displayName: '\u00C9quipe';
  };
  attributes: {
    texteLien: Schema.Attribute.String;
    titre: Schema.Attribute.String;
    titreAgence: Schema.Attribute.String;
    titrePartenaires: Schema.Attribute.String;
  };
}

export interface AccueilFin extends Struct.ComponentSchema {
  collectionName: 'components_accueil_fins';
  info: {
    displayName: 'Fin de page';
  };
  attributes: {
    texte: Schema.Attribute.Text;
    titre: Schema.Attribute.String;
  };
}

export interface AccueilLogos extends Struct.ComponentSchema {
  collectionName: 'components_accueil_logos';
  info: {
    displayName: 'Bande de logos';
  };
  attributes: {
    logos: Schema.Attribute.Relation<
      'oneToMany',
      'api::logo-client.logo-client'
    >;
  };
}

export interface AccueilOuverture extends Struct.ComponentSchema {
  collectionName: 'components_accueil_ouvertures';
  info: {
    displayName: 'Ouverture';
  };
  attributes: {
    ecrans: Schema.Attribute.Media<'images', true>;
    intro: Schema.Attribute.Text;
    photo: Schema.Attribute.Media<'images'>;
    recitLien: Schema.Attribute.String;
    recitTexte: Schema.Attribute.Text;
    recitTitre: Schema.Attribute.String;
    texteLien: Schema.Attribute.String;
    titre: Schema.Attribute.String;
  };
}

export interface AccueilProjets extends Struct.ComponentSchema {
  collectionName: 'components_accueil_projets';
  info: {
    displayName: 'Projets choisis';
  };
  attributes: {
    projets: Schema.Attribute.Relation<'oneToMany', 'api::projet.projet'>;
    titre: Schema.Attribute.String;
  };
}

export interface AccueilServices extends Struct.ComponentSchema {
  collectionName: 'components_accueil_services';
  info: {
    displayName: 'Services';
  };
  attributes: {
    titre: Schema.Attribute.String;
  };
}

export interface PiedGroupe extends Struct.ComponentSchema {
  collectionName: 'components_pied_groupes';
  info: {
    displayName: 'Groupe de partenaires';
  };
  attributes: {
    logos: Schema.Attribute.Component<'pied.logo', true>;
    noteTexte: Schema.Attribute.Text;
    noteTitre: Schema.Attribute.String;
    titre: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PiedLogo extends Struct.ComponentSchema {
  collectionName: 'components_pied_logos';
  info: {
    displayName: 'Logo de partenaire';
  };
  attributes: {
    adresse: Schema.Attribute.String;
    hauteur: Schema.Attribute.Integer;
    image: Schema.Attribute.Media<'images'>;
    nom: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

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

export interface ReglagesBureau extends Struct.ComponentSchema {
  collectionName: 'components_reglages_bureaus';
  info: {
    displayName: 'Bureau';
  };
  attributes: {
    codePostal: Schema.Attribute.String;
    departement: Schema.Attribute.String;
    rue: Schema.Attribute.String;
    ville: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ReglagesVideo extends Struct.ComponentSchema {
  collectionName: 'components_reglages_videos';
  info: {
    displayName: 'Vid\u00E9o de pr\u00E9sentation';
  };
  attributes: {
    fichier: Schema.Attribute.Media<'videos'>;
    image: Schema.Attribute.Media<'images'>;
    minutes: Schema.Attribute.Integer;
    miseEnLigne: Schema.Attribute.Date;
    texteBouton: Schema.Attribute.String;
    texteBoutonCourt: Schema.Attribute.String;
    titre: Schema.Attribute.String;
    youtube: Schema.Attribute.String;
  };
}

export interface ServicesFamille extends Struct.ComponentSchema {
  collectionName: 'components_services_familles';
  info: {
    displayName: 'Famille de services';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    services: Schema.Attribute.Relation<'oneToMany', 'api::service.service'>;
    texte: Schema.Attribute.Text;
    titre: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ServicesTitresOffre extends Struct.ComponentSchema {
  collectionName: 'components_services_titres_offres';
  info: {
    displayName: 'Titres des pages d\u2019offre';
  };
  attributes: {
    titreFin: Schema.Attribute.String;
    titrePoints: Schema.Attribute.String;
  };
}

export interface ServicesTitresService extends Struct.ComponentSchema {
  collectionName: 'components_services_titres_services';
  info: {
    displayName: 'Titres des pages de service';
  };
  attributes: {
    titreEquipe: Schema.Attribute.String;
    titreFin: Schema.Attribute.String;
    titrePoints: Schema.Attribute.String;
    titreProjets: Schema.Attribute.String;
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
      'accueil.avis': AccueilAvis;
      'accueil.blog': AccueilBlog;
      'accueil.cap-croissance': AccueilCapCroissance;
      'accueil.equipe': AccueilEquipe;
      'accueil.fin': AccueilFin;
      'accueil.logos': AccueilLogos;
      'accueil.ouverture': AccueilOuverture;
      'accueil.projets': AccueilProjets;
      'accueil.services': AccueilServices;
      'pied.groupe': PiedGroupe;
      'pied.logo': PiedLogo;
      'projet.fait': ProjetFait;
      'reglages.bureau': ReglagesBureau;
      'reglages.video': ReglagesVideo;
      'services.famille': ServicesFamille;
      'services.titres-offre': ServicesTitresOffre;
      'services.titres-service': ServicesTitresService;
      'shared.encadre': SharedEncadre;
      'shared.lien': SharedLien;
      'shared.point': SharedPoint;
      'shared.seo': SharedSeo;
    }
  }
}
