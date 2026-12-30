/**
 * Référencement : ce que Google, les réseaux sociaux et les IA lisent de chaque page.
 *
 * Tous les champs sont facultatifs. Un champ absent est calculé depuis le
 * contenu de la page (voir src/lib/seo.ts) : on ne remplit que ce que l'on veut
 * changer. Exemple :
 *
 *   "/contact": { metaTitle: "Contacter WebSteem", metaDescription: "…" },
 */

/** Mêmes noms que le composant Strapi « shared.seo ». */
export interface ReglageSeo {
  /** Titre de l'onglet et des résultats de recherche, en entier (« – WebSteem » n'est pas ajouté). 60 caractères au plus */
  metaTitle?: string | null;
  /** Texte sous le titre dans les résultats de recherche. 150 caractères au plus */
  metaDescription?: string | null;
  /** Image affichée quand la page est partagée, 1200 × 630 : chemin dans public/ ou adresse complète */
  shareImage?: string | null;
  /** Adresse de référence, seulement si ce contenu existe déjà à une autre adresse */
  canonicalUrl?: string | null;
  /** true : la page reste en ligne, mais sort de Google et du plan du site */
  masquer?: boolean | null;
}

/**
 * Une ligne par page. Les articles écrits dans Strapi apportent leurs propres
 * champs : une ligne ne leur sert qu'à être masqués.
 */
export const reglagesSeo: Record<string, ReglageSeo> = {
  "/": {},

  "/services": {},
  "/services/sites": {},
  "/services/applications": {},
  "/services/seo": {},
  "/services/publicite": {},
  "/services/reseaux-sociaux": {},
  "/services/e-mailing": {},
  "/services/formation": {},
  "/services/hebergement": {},

  "/offres/cap-croissance": {},
  "/offres/fiche-google": {},
  "/offres/suivi-seo": {},
  "/offres/visibilite-ia": {},
  "/offres/retractation": {},
  "/offres/affiches-ia": {},

  "/agence-web/grenoble": {},
  "/agence-web/toulon": {},
  "/agence-web/marseille": {},
  "/agence-web/aix-en-provence": {},

  "/portfolio": {},
  "/portfolio/caf": {},
  "/portfolio/foulards": {},
  "/portfolio/siladen": {},
  "/portfolio/caldo": {},
  "/portfolio/vraac": {},
  "/portfolio/colline": {},
  "/portfolio/ez": {},
  "/portfolio/cristal": {},
  "/portfolio/nicollet": {},
  "/portfolio/fulkit": {},
  "/portfolio/resulgence": {},
  "/portfolio/alpes": {},

  "/equipe": {},
  "/references": {},
  "/engagements-rse": {},
  "/faq": {},
  "/contact": {},
  "/rendez-vous": {},
  "/paiement": {},
  // Toujours masquée, quel que soit ce réglage (voir src/lib/seo.ts)
  "/espace-client": {},

  "/blog": {},
  "/blog/cap-croissance": {},
  "/blog/amortissement-site": {},
  "/blog/boutique-cbd": {},
  "/blog/ekolia": {},
  "/blog/redirections-301": {},
  "/blog/eco-conception": {},

  "/mentions-legales": {},
  "/cgv": {},
  "/politique-de-confidentialite": {},
  "/plan-du-site": {},
};

/**
 * Ce que les IA ont le droit de faire du site. `false` ferme tout le site aux
 * robots concernés, dont la liste est dans src/app/robots.ts.
 */
export const accesIa = {
  /** Recherche par IA : lire le site pour répondre à une question et le citer */
  recherche: true,
  /** Entraînement des IA : apprendre du site pour créer les prochains modèles */
  entrainement: true,
};
