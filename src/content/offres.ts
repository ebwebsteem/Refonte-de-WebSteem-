import type { Point } from "./types";

/** Les offres prêtes à démarrer : /offres/[id]. */
export interface Offre {
  id: string;
  nom: string;
  titre: string;
  intro: string;
  /** Présent : l'offre se souscrit en ligne (page /paiement) */
  prix?: string;
  points: Point[];
  lien?: { texte: string; href: string };
}

export const offres: Offre[] = [
  {
    id: "cap-croissance",
    nom: "Cap Croissance",
    titre: "Cap Croissance, l’accompagnement pour vendre plus.",
    intro: "Des formules sur mesure pour les TPE, les PME et les professions libérales qui veulent augmenter leur chiffre d’affaires.",
    points: [
      { titre: "Pour qui", texte: "TPE, PME et professions libérales" },
      { titre: "Comment", texte: "Des formules adaptées à votre activité" },
      { titre: "Le contenu des formules", texte: "[À FOURNIR]" },
    ],
    lien: { texte: "capcroissance-sud.fr", href: "http://capcroissance-sud.fr" },
  },
  {
    id: "fiche-google",
    nom: "Fiche d’établissement Google",
    titre: "Votre fiche Google, tenue à jour.",
    intro: "Quand on vous cherche, c’est souvent la première chose qu’on voit. Nous nous occupons de votre fiche d’établissement.",
    points: [{ titre: "Ce que l’on gère", texte: "[À FOURNIR]" }, { titre: "Tarif", texte: "[À FOURNIR]" }],
  },
  {
    id: "suivi-seo",
    nom: "Rapports et audits SEO",
    titre: "Savoir où vous en êtes sur Google.",
    intro: "Des rapports de positionnement et des audits techniques, chaque mois.",
    prix: "39 € HT par mois",
    points: [
      { titre: "Rapports de positionnement", texte: "Votre place dans les résultats de recherche" },
      { titre: "Audits techniques", texte: "Ce qui freine votre site, et quoi corriger" },
    ],
  },
  {
    id: "visibilite-ia",
    nom: "Visibilité dans les IA",
    titre: "Les IA parlent-elles de vous ?",
    intro: "Un rapport sur la présence de votre entreprise dans les réponses des assistants IA.",
    points: [{ titre: "Le rapport", texte: "[À FOURNIR]" }, { titre: "Tarif", texte: "[À FOURNIR]" }],
  },
  {
    id: "retractation",
    nom: "Délai de rétractation",
    titre: "Votre boutique est-elle en règle ?",
    intro: "Un point sur la législation du délai de rétractation pour les boutiques en ligne.",
    points: [
      { titre: "Ce que dit la loi", texte: "[À FOURNIR, à faire valider par un juriste]" },
      { titre: "Notre aide", texte: "[À FOURNIR]" },
    ],
  },
  {
    id: "affiches-ia",
    nom: "Script pour affiches IA",
    titre: "Vos affiches faites par IA, en mieux.",
    intro: "Un script qui améliore le look des affiches créées par IA.",
    points: [
      { titre: "Ce que fait le script", texte: "[À FOURNIR]" },
      { titre: "Comment le recevoir", texte: "En échange de votre adresse e-mail" },
    ],
  },
];
