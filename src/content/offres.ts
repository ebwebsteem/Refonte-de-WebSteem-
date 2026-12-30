import type { LienTexte, Point } from "./types";

/** Site de l'offre Cap Croissance : lien repris sur l'accueil, la page de l'offre et l'article qui en parle. */
export const siteCapCroissance: LienTexte = {
  texte: "Voir le site Cap Croissance",
  href: "https://capcroissance-sud.fr/",
};

/** Les offres prêtes à démarrer : /offres/[id]. */
export interface Offre {
  id: string;
  nom: string;
  titre: string;
  intro: string;
  /** Présent : l'offre se souscrit en ligne (page /paiement) */
  prix?: string;
  points: Point[];
  /** Site de l'offre : lien à côté du premier bouton, vers un nouvel onglet */
  site?: LienTexte;
  /** Lien sous la liste, avec le texte qui l'annonce */
  lien?: LienTexte & { intro: string };
}

export const offres: Offre[] = [
  {
    id: "cap-croissance",
    nom: "Cap Croissance",
    titre: "Cap Croissance, l’accompagnement pour vendre plus.",
    intro:
      "Des formules sur mesure pour les TPE, les PME et les professions libérales qui veulent augmenter leur chiffre d’affaires.",
    points: [
      {
        titre: "Visibilité",
        texte:
          "250 € HT par mois. Pour les indépendants : fiche Google et annuaires, mini-site de 6 pages maximum, hébergement et maintenance",
      },
      {
        titre: "Développement",
        texte:
          "450 € HT par mois. Pour les TPE : site personnalisé de 15 pages maximum, référencement suivi, calendrier pour vos réseaux sociaux",
      },
      {
        titre: "Croissance",
        texte:
          "850 € HT par mois. Pour les PME : site avancé ou boutique, référencement continu, e-mailing, 1 à 2 heures de conseil par mois",
      },
      { titre: "Avant de choisir", texte: "Un diagnostic offert, sans engagement" },
      { titre: "Avec qui", texte: "Emmanuel Bertrand et Christophe Vitiello, de Mars Conseil" },
    ],
    site: siteCapCroissance,
    lien: { intro: "Toutes les formules", texte: "capcroissance-sud.fr", href: siteCapCroissance.href },
  },
  {
    id: "fiche-google",
    nom: "Fiche d’établissement Google",
    titre: "Votre fiche Google, tenue à jour.",
    intro:
      "Quand on vous cherche, c’est souvent la première chose qu’on voit. Nous nous occupons de votre fiche d’établissement.",
    points: [
      {
        titre: "Ce que l’on gère",
        texte: "Votre fiche, votre présence dans les annuaires et la cohérence de vos informations",
      },
      {
        titre: "Ce qui compte",
        texte: "Des horaires et des coordonnées exacts, de belles photos, des avis clients, des nouveautés publiées",
      },
      { titre: "Ce que vous y gagnez", texte: "Une meilleure place dans les recherches près de chez vous" },
      { titre: "Tarif", texte: "Compris dans les formules Cap Croissance, à partir de 250 € HT par mois" },
    ],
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
    points: [
      { titre: "Le rapport", texte: "[À FOURNIR]" },
      { titre: "Tarif", texte: "[À FOURNIR]" },
    ],
  },
  {
    id: "retractation",
    nom: "Délai de rétractation",
    titre: "Votre boutique est-elle en règle ?",
    intro: "Un point sur la législation du délai de rétractation pour les boutiques en ligne.",
    points: [
      {
        titre: "14 jours pour changer d’avis",
        texte:
          "Au minimum : c’est le temps dont dispose un particulier pour renoncer à un achat en ligne, sans donner de raison",
      },
      {
        titre: "Depuis le 19 juin 2026",
        texte:
          "Il doit pouvoir le faire sur votre site, gratuitement, avec une fonction facile à trouver : « renoncer au contrat ici »",
      },
      { titre: "Notre aide", texte: "[À FOURNIR]" },
    ],
    lien: {
      intro: "Le détail et les exceptions",
      texte: "economie.gouv.fr",
      href:
        "https://www.economie.gouv.fr/particuliers/mes-droits-conso/bien-consommer/vente-distance-tout-savoir-sur-votre-droit-de-retractation",
    },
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
