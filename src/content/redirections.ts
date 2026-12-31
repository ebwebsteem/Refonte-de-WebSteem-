/**
 * Adresses de l'ancien site et leur nouvelle page. Les redirections sont
 * permanentes : Google reporte sur la nouvelle page ce que l'ancienne avait
 * gagné. Lu par next.config.ts : reconstruire le site après un changement.
 *
 * « /:suite* » reprend tout ce qui suit. Les anciens articles seront ajoutés
 * quand ils seront dans Strapi.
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
};
