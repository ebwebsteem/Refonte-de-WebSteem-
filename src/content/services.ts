import type { Point } from "./types";

/** Les huit métiers de l'agence : liste de l'accueil et pages /services/[id]. */
export interface Service {
  id: string;
  /** Nom complet, ex. « Référencement naturel (SEO) » */
  nom: string;
  /** Nom des grandes listes, ex. « Référencement » */
  nomCourt: string;
  /** Précision affichée sous le nom */
  resume: string;
  titre: string;
  intro: string;
  points: Point[];
  /** Identifiants de src/content/equipe.ts */
  equipe: string[];
  /** Identifiants de src/content/projets.ts */
  projets: string[];
  image: string;
}

export const services: Service[] = [
  {
    id: "sites",
    nom: "Sites web vitrine et e-commerce",
    nomCourt: "Sites web",
    resume: "Création, refonte et maintenance",
    titre: "Un site vitrine ou une boutique, faits pour vous.",
    intro: "Nous créons votre site ou refaisons celui que vous avez, puis nous l’entretenons.",
    points: [
      { titre: "Création et refonte", texte: "Site vitrine, boutique en ligne, réservation en ligne" },
      { titre: "Maintenance", texte: "Technique, corrective et évolutive" },
      { titre: "Outils", texte: "WordPress, PrestaShop, Drupal, Symfony ou React, selon le projet" },
    ],
    equipe: ["emmanuel", "gregory", "quentin", "pierre", "florence", "elsi", "marjorie"],
    projets: ["foulards", "vraac", "colline"],
    image: "/images/c-site.webp",
  },
  {
    id: "applications",
    nom: "Applications mobiles",
    nomCourt: "Applications",
    resume: "Android et iOS, sur mesure",
    titre: "Votre application, sur Android et iOS.",
    intro: "Nous dessinons et développons des applications sur mesure.",
    points: [
      { titre: "Design", texte: "Écrans et parcours dessinés pour votre usage" },
      { titre: "Développement", texte: "Android et iOS" },
    ],
    equipe: ["emmanuel", "gregory", "quentin", "pierre", "florence"],
    projets: [],
    image: "/images/s-tablette.webp",
  },
  {
    id: "seo",
    nom: "Référencement naturel (SEO)",
    nomCourt: "Référencement",
    resume: "Être trouvé sur les moteurs de recherche",
    titre: "Que vos clients vous trouvent.",
    intro: "Nous optimisons votre site pour qu’il remonte dans les résultats de recherche.",
    points: [
      { titre: "Optimisation du site", texte: "Contenus, structure et technique" },
      { titre: "Suivi", texte: "Rapports de positionnement et audits techniques" },
    ],
    equipe: ["corinne", "emmanuel", "philippe"],
    projets: ["siladen", "ez", "caldo"],
    image: "/images/p-siladen.webp",
  },
  {
    id: "publicite",
    nom: "Publicité en ligne (SEA)",
    nomCourt: "Publicité",
    resume: "Google Ads, Facebook Ads, LinkedIn Ads",
    titre: "Des publicités devant les bonnes personnes.",
    intro: "Nous préparons et suivons vos campagnes en ligne.",
    points: [
      { titre: "Google Ads", texte: "Annonces sur le moteur de recherche" },
      { titre: "Facebook Ads et LinkedIn Ads", texte: "Annonces sur les réseaux sociaux" },
    ],
    equipe: ["william", "corinne", "emilie"],
    projets: [],
    image: "/images/b-amortir.webp",
  },
  {
    id: "reseaux-sociaux",
    nom: "Réseaux sociaux",
    nomCourt: "Réseaux sociaux",
    resume: "Conseil en communication",
    titre: "Savoir quoi publier, et où.",
    intro: "Nous vous conseillons pour communiquer sur les réseaux sociaux.",
    points: [
      { titre: "Conseil", texte: "Choix des réseaux, du ton et des sujets" },
      { titre: "Accompagnement", texte: "Avec deux community managers partenaires" },
    ],
    equipe: ["julie", "emilie", "laura", "isabelle", "erich", "christian"],
    projets: [],
    image: "/images/p-vraac.webp",
  },
  {
    id: "e-mailing",
    nom: "E-mailing",
    nomCourt: "E-mailing",
    resume: "Conseil et accompagnement de campagnes",
    titre: "Des e-mails que l’on a envie d’ouvrir.",
    intro: "Nous vous accompagnons pour préparer et envoyer vos campagnes.",
    points: [
      { titre: "Conseil", texte: "Objectif, message et destinataires" },
      { titre: "Rédaction", texte: "Avec un concepteur-rédacteur partenaire" },
    ],
    equipe: ["philippe", "christophe", "emmanuel"],
    projets: [],
    image: "/images/p-caldo.webp",
  },
  {
    id: "formation",
    nom: "Formation",
    nomCourt: "Formation",
    resume: "Webmarketing, gestion de site, réseaux sociaux",
    titre: "Devenir autonome sur votre site.",
    intro: "Nous formons les équipes aux outils et aux méthodes du web.",
    points: [
      { titre: "Gestion de site web", texte: "Modifier vos pages et vos contenus" },
      { titre: "Webmarketing et communication digitale", texte: "Les bases et la pratique" },
      { titre: "Réseaux sociaux", texte: "Publier et suivre" },
    ],
    equipe: ["emmanuel", "noel", "deborah"],
    projets: [],
    image: "/images/p-resulgence.webp",
  },
  {
    id: "hebergement",
    nom: "Hébergement",
    nomCourt: "Hébergement",
    resume: "Disponibilité et sécurité, 7 j/7 et 24 h/24",
    titre: "Votre site, en ligne et en sécurité.",
    intro: "Nous hébergeons votre site et veillons à sa disponibilité, 7 j/7 et 24 h/24.",
    points: [
      { titre: "Disponibilité et sécurité", texte: "7 j/7 et 24 h/24" },
      { titre: "Hébergement vert", texte: "Choisi pour limiter l’empreinte de votre site" },
    ],
    equipe: ["emmanuel", "deborah", "quentin"],
    projets: ["colline", "vraac", "alpes"],
    image: "/images/b-eco.webp",
  },
];
