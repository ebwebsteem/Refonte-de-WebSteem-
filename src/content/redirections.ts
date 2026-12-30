/**
 * Adresses de l'ancien site et leur nouvelle page. Elles servent à remplir
 * Strapi, et à construire le site quand Strapi est éteint : ensuite, les
 * redirections s'ajoutent dans Strapi. Elles sont permanentes : Google reporte
 * sur la nouvelle page ce que l'ancienne avait gagné.
 *
 * « /:suite* » reprend tout ce qui suit.
 */
export const redirections: Record<string, string> = {
  "/equipe-agence-web-marketing-digital": "/equipe",
  "/projets-agence-web": "/portfolio",
  "/portfolio-cat/:suite*": "/portfolio",
  "/references-clients-projets-web": "/references",
  "/raison-etre-charte-engagement-rse": "/engagements-rse",
  "/contact-agence-web": "/contact",
  "/demande-devis-site-web": "/contact",
  "/demande-de-check-list": "/contact",
  "/rdv-agence-web": "/rendez-vous",
  "/blog-marketing-digital": "/blog",

  "/project/club-alpin-francais-grenoble-isere-reprise-projet-web": "/portfolio/caf",
  "/project/cb-foulards-boutique-grenoble": "/portfolio/foulards",
  "/project/siladen-referencement-naturel-seo": "/portfolio/siladen",
  "/project/caldo-torrefaction-torrefacteur-artisanal": "/portfolio/caldo",
  "/project/vraac-media-culturel-grenoble": "/portfolio/vraac",
  "/project/la-colline-location-salle-annecy": "/portfolio/colline",
  "/project/ezproduction-photographe-pro-grenoble": "/portfolio/ez",
  "/project/boutique-en-ligne-lithotherapie": "/portfolio/cristal",
  "/project/site-web-nicollet-chauffage": "/portfolio/nicollet",
  "/project/site-e-commerce-fulkit-rider-shop": "/portfolio/fulkit",
  "/project/site-web-resulgence": "/portfolio/resulgence",
  "/project/site-web-alpes-recrutement": "/portfolio/alpes",

  "/micro-entrepreneurs-baisse-plafond-budget-formations": "/blog/micro-entrepreneurs-baisse-plafond-budget-formations",
  "/eco-conception-sites-web-demarche-avenir-durable": "/blog/eco-conception-sites-web-demarche-avenir-durable",
  "/comment-transformer-boutique-en-ligne-machine-a-vendre":
    "/blog/comment-transformer-boutique-en-ligne-machine-a-vendre",
  "/importance-fiche-etablissement-google-optimisee": "/blog/importance-fiche-etablissement-google-optimisee",
  "/flexclip-alternative-capcut-creer-videos-professionnelles":
    "/blog/flexclip-alternative-capcut-creer-videos-professionnelles",
  "/comment-mettre-en-place-des-redirections-301-pour-un-dispositif-web-sous-symfony":
    "/blog/comment-mettre-en-place-des-redirections-301-pour-un-dispositif-web-sous-symfony",
  "/ekolia-visibilite-entreprises-rse-isere-plateforme-web-agile":
    "/blog/ekolia-visibilite-entreprises-rse-isere-plateforme-web-agile",
  "/lancement-boutique-en-ligne-pure-option-cbd-etude-de-cas":
    "/blog/lancement-boutique-en-ligne-pure-option-cbd-etude-de-cas",
  "/amortissement-dun-site-internet-ce-que-dit-la-comptabilite-francaise-et-ce-que-beaucoup-de-dirigeants-font-mal":
    "/blog/amortissement-dun-site-internet-ce-que-dit-la-comptabilite-francaise-et-ce-que-beaucoup-de-dirigeants-font-mal",
  "/offre-cap-croissance-accompagnement-booster-chiffre-affaires-tpe-pme-professions-liberales":
    "/blog/offre-cap-croissance-accompagnement-booster-chiffre-affaires-tpe-pme-professions-liberales",
};
