import { siteCapCroissance } from "./offres";
import type { LienTexte } from "./types";

/**
 * Les six articles de la maquette. Le blog lit Strapi en priorité
 * (src/lib/articles.ts) : ceux-ci s'affichent si Strapi est éteint ou vide.
 */
export interface PartieArticle {
  titre: string;
  /** Absent : le texte reste à reprendre du site actuel, et la partie ne s'affiche pas */
  texte?: string;
}

export interface ArticleLocal {
  slug: string;
  titre: string;
  /** AAAA-MM-JJ */
  date: string;
  image: string;
  chapo: string;
  parties: PartieArticle[];
  /** Site présenté par l'article : lien à la fin, à côté du bouton de rendez-vous */
  site?: LienTexte;
}

export const articlesLocaux: ArticleLocal[] = [
  {
    slug: "cap-croissance",
    titre: "Cap Croissance : l’accompagnement pour booster le chiffre d’affaires des TPE, PME et professions libérales",
    date: "2026-09-28",
    image: "/images/b-cap.webp",
    chapo: "Et si votre entreprise franchissait un cap décisif ce trimestre ?",
    parties: [],
    site: siteCapCroissance,
  },
  {
    slug: "amortissement-site",
    titre: "Amortissement d’un site internet : ce que dit la comptabilité française",
    date: "2026-09-08",
    image: "/images/b-amortir.webp",
    chapo: "Un site e-commerce facturé 15 000 € par votre agence web : charge de l’exercice ou investissement à étaler sur plusieurs années ?",
    parties: [
      {
        titre: "Le principe de base : tout ne s’amortit pas",
        texte: "Amortir, c’est étaler dans le temps le coût d’un bien qui perd de la valeur avec l’usage. Mécaniquement, cela suppose que ce bien soit d’abord inscrit à l’actif du bilan, c’est-à-dire qu’il soit reconnu comme une immobilisation.",
      },
      { titre: "Ce qu’a changé le règlement ANC n° 2023-05" },
      { titre: "Les trois temps d’un projet de site" },
      { titre: "Sur quelle durée amortir un site internet ?" },
      { titre: "Les erreurs les plus fréquentes" },
      { titre: "Ce qu’un dirigeant de PME peut faire concrètement" },
    ],
  },
  {
    slug: "boutique-cbd",
    titre: "Créer une boutique en ligne CBD professionnelle : étude de cas Pure Option CBD",
    date: "2026-07-23",
    image: "/images/b-cbd.webp",
    chapo: "En juin 2026, la boutique Pure Option CBD est passée d’un site fait maison à une plateforme professionnelle.",
    parties: [],
  },
  {
    slug: "ekolia",
    titre: "Ekolia : propulser la visibilité des entreprises RSE en Isère",
    date: "2026-02-06",
    image: "/images/b-ekolia.webp",
    chapo: "WebSteem est l’un des membres cofondateurs de l’association Ekolia, créée en janvier 2026.",
    parties: [],
  },
  {
    slug: "redirections-301",
    titre: "Comment mettre en place des redirections 301 sous Symfony ?",
    date: "2025-10-10",
    image: "/images/b-301.webp",
    chapo: "Quand un site est entièrement refait, les redirections permanentes sont essentielles pour son référencement.",
    parties: [],
  },
  {
    slug: "eco-conception",
    titre: "L’éco-conception de sites web : une démarche essentielle",
    date: "2025-03-19",
    image: "/images/b-eco.webp",
    chapo: "Un site plus léger consomme moins et s’affiche plus vite.",
    parties: [],
  },
];
