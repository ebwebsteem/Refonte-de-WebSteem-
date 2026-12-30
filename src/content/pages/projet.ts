import { avis } from "../avis";
import { projets, type Projet } from "../projets";
import type { LienTexte } from "../types";

/** Une ligne de la fiche : « Client », « Prestations »… */
export interface Fait {
  nom: string;
  valeur: string;
  /** Adresse d'un autre site : la valeur devient un lien */
  href?: string;
}

/** Récit complet d'un projet. Un projet sans récit garde sa mention [À FOURNIR]. */
interface Recit {
  titre: string;
  intro: string;
  faits: Fait[];
  /** Fiche sans la ligne « Prestations » */
  sansPrestations?: boolean;
  /** Le site du client */
  site: LienTexte;
  captures?: { src: string; alt: string }[];
  suivi: { titre: string; texte: string; points: string[] };
}

const recits: Record<string, Recit> = {
  caf: {
    titre: "Prendre la relève pour un club alpin de 1874.",
    intro:
      "L’agence qui avait développé le site cessait son activité. Le club cherchait une équipe pour le reprendre, sans tout refaire.",
    faits: [
      { nom: "Client", valeur: "Club Alpin Français Grenoble Isère" },
      { nom: "Adhérents", valeur: "Environ 2 000" },
      { nom: "Contrat de maintenance", valeur: "Depuis décembre 2023" },
      { nom: "Technique", valeur: "Symfony 6.4, PHP 8.3" },
    ],
    sansPrestations: true,
    site: { texte: "cafgrenoble.com", href: "https://www.cafgrenoble.com/" },
    captures: [
      { src: "/images/c-site.webp", alt: "Accueil du site du club" },
      { src: "/images/c-prog.webp", alt: "Programme des activités" },
      { src: "/images/c-biblio.webp", alt: "Bibliothèque du club" },
    ],
    suivi: {
      titre: "Corriger vite, améliorer sans cesse.",
      texte:
        "Tout dysfonctionnement est corrigé en 48 heures maximum. Le reste du temps, le site évolue avec les besoins du club.",
      points: [
        "Mise à jour de Symfony 4.4 vers 6.4 et de PHP 7.4 vers 8.3",
        "Moteur de recherche sur mesure pour la bibliothèque",
        "Inscription aux programmes simplifiée",
        "Sécurité du site renforcée",
        "Photothèque refaite avec Piwigo",
        "Actualités et comptes-rendus reliés à la photothèque",
      ],
    },
  },
  foulards: {
    titre: "Rajeunir une boutique ouverte en 2014.",
    intro:
      "CB Foulards est la marque de foulards en soie de Catherine et Christian Faedda, à Grenoble. Leur boutique en ligne avait pris de l’âge, mais elle était bien placée sur les moteurs de recherche : il fallait la mettre à jour sans perdre cette place.",
    faits: [
      { nom: "Client", valeur: "CB Foulards" },
      { nom: "Lieu", valeur: "Grenoble" },
      { nom: "Ensemble depuis", valeur: "2021" },
      { nom: "Technique", valeur: "PrestaShop" },
    ],
    site: { texte: "monfoulardensoie.fr", href: "https://monfoulardensoie.fr/" },
    suivi: {
      titre: "Une mise à jour, puis un suivi.",
      texte:
        "La boutique a rouvert avec un nouveau thème et une version récente. Depuis, nous l’entretenons et nous améliorons régulièrement son référencement.",
      points: [
        "Sauvegarde des fichiers, de la base de données et des traductions",
        "Thème remplacé par un plus actuel",
        "PrestaShop passé de la version 1.6 à la version 1.7",
        "Modules récupérés et mis à jour",
        "Tests complets avant la réouverture",
      ],
    },
  },
  siladen: {
    titre: "Attirer les entreprises qui veulent sortir du bureau.",
    intro:
      "Siladen organise des séminaires et des journées d’équipe en pleine nature. Son fondateur, Vladimir Monavon, voulait recevoir plus de demandes sérieuses par son site.",
    faits: [
      { nom: "Client", valeur: "Siladen" },
      { nom: "Lieu", valeur: "Trièves (Isère)" },
      { nom: "Mission", valeur: "Été 2025" },
      { nom: "Avec", valeur: "Corinne Rangod, agence Pluvian" },
    ],
    site: { texte: "siladen-co.fr", href: "https://www.siladen-co.fr/" },
    suivi: {
      titre: "Un audit avant la publicité.",
      texte:
        "Vladimir Monavon a reçu des recommandations précises pour finir d’optimiser son site, avant d’envisager des campagnes en ligne.",
      points: [
        "Mots-clés choisis d’après les recherches des clients et le travail des concurrents",
        "Contenus organisés par page et par thème",
        "Titres et descriptions des pages à réécrire",
        "Sites où obtenir des liens vers Siladen",
        "Restitution d’une heure avec le dirigeant",
      ],
    },
  },
  caldo: {
    titre: "Vendre en ligne un café torréfié en Isère.",
    intro:
      "Gaëlle et Denis Lantelme torréfient leur café dans leur atelier de Pierre-Châtel. Début 2022, ils voulaient vendre davantage sur Internet, avec un site à refaire entièrement.",
    faits: [
      { nom: "Client", valeur: "Caldo Torréfaction" },
      { nom: "Lieu", valeur: "Pierre-Châtel (Isère)" },
      { nom: "Refonte", valeur: "2022" },
    ],
    site: { texte: "caldo-torrefaction.fr", href: "https://caldo-torrefaction.fr/" },
    suivi: {
      titre: "Une boutique, et un plan pour la faire connaître.",
      texte:
        "En plus du site, nous avons aidé Caldo à choisir ses moyens de communication, sur le web et les réseaux sociaux, selon son temps et son budget.",
      points: [
        "Mise en page aérée, lisible sur téléphone et tablette",
        "Paiement sécurisé et retrait sur place",
        "Fiches produits qui proposent d’autres cafés, thés ou tisanes",
        "Espace client avec les commandes et les factures",
        "Produits et actualités faciles à mettre à jour",
        "Mesure de l’audience et de l’origine des visites",
      ],
    },
  },
  vraac: {
    titre: "Un site qui prépare aussi le journal papier.",
    intro:
      "VRaAC guide les Grenoblois dans leurs sorties culturelles. Lancé en 2024 par deux anciens du Petit Bulletin, ce média gratuit avait besoin d’un vrai outil de travail, pas seulement d’une vitrine.",
    faits: [
      { nom: "Client", valeur: "VRaAC" },
      { nom: "Lieu", valeur: "Grenoble" },
      { nom: "En ligne depuis", valeur: "Mai 2025" },
      { nom: "Technique", valeur: "WordPress et développement spécifique" },
    ],
    site: { texte: "vraac.fr", href: "https://vraac.fr/" },
    suivi: {
      titre: "Un seul outil pour trois supports.",
      texte:
        "L’équipe y prépare ses contenus pour le site, le mensuel et la newsletter. Nous le faisons évoluer selon ses besoins.",
      points: [
        "Agenda détaillé des sorties de la région",
        "Articles du mensuel repris en ligne",
        "Accès pour les journalistes extérieurs",
        "Programmes proposés par les organisateurs eux-mêmes",
        "Emplacements pour la publicité",
      ],
    },
  },
  colline: {
    titre: "Faire connaître un nouveau lieu, et vite.",
    intro:
      "Cécilie et Mathieu louent des salles en pleine nature à des formateurs, des thérapeutes et des artistes, et proposent des cours de yoga. Il leur fallait un site sans attendre.",
    faits: [
      { nom: "Client", valeur: "La Colline" },
      { nom: "Lieu", valeur: "Région d’Annecy" },
      { nom: "En ligne depuis", valeur: "Janvier 2025" },
      { nom: "Langues", valeur: "Français et anglais" },
    ],
    site: { texte: "lacolline-events.com", href: "https://lacolline-events.com/" },
    suivi: {
      titre: "Les demandes sont venues toutes seules.",
      texte: "Les premières demandes de réservation sont arrivées peu après la mise en ligne.",
      points: [
        "Présentation détaillée des salles Les Alpages et La Pyramide",
        "Formulaire de demande de réservation",
        "Cours de yoga à réserver en ligne",
        "Plan d’accès et contact",
        "Pages, images et vidéos faciles à modifier",
      ],
    },
  },
  ez: {
    titre: "Un site où le photographe se reconnaît.",
    intro:
      "Erich Zann réalise des portraits, des reportages et des visites virtuelles pour les entreprises, et donne des cours aux particuliers. En 2023, son site était lent et ne montrait plus tout ce qu’il faisait.",
    faits: [
      { nom: "Client", valeur: "EZProduction" },
      { nom: "Lieu", valeur: "Grenoble" },
      { nom: "Technique", valeur: "WordPress" },
    ],
    site: { texte: "ezproduction.fr", href: "https://ezproduction.fr/" },
    suivi: {
      titre: "Tout revoir, sans changer d’outil.",
      texte:
        "Erich Zann garde WordPress et son hébergement. Tout le reste a changé, et le site présente à nouveau l’ensemble de son travail.",
      points: [
        "Graphisme et ergonomie entièrement refaits",
        "Menu principal réorganisé",
        "Nouveau style de portfolios",
        "Offres et tarifs présentés autrement",
        "Avis de clients ajoutés",
        "Chargement et référencement améliorés",
      ],
    },
  },
  cristal: {
    titre: "Un premier site, prêt pour la Foire de Vienne.",
    intro:
      "Stéphanie Grand propose des soins énergétiques, des ateliers et des bracelets en pierres qu’elle fabrique. Elle n’avait pas de site : on la trouvait seulement sur Facebook, Instagram et Google.",
    faits: [
      { nom: "Client", valeur: "L’Univers Cristallin" },
      { nom: "Lieu", valeur: "Beauvoir-de-Marc (Isère)" },
      { nom: "En ligne depuis", valeur: "Octobre 2024" },
      { nom: "Technique", valeur: "WordPress et WooCommerce" },
    ],
    site: { texte: "univers-cristallin.com", href: "https://univers-cristallin.com/" },
    suivi: {
      titre: "Vendre, réserver, encaisser.",
      texte:
        "Le site a été livré avant la foire des 12 et 13 octobre 2024, à laquelle Stéphanie Grand participait. Elle en est propriétaire.",
      points: [
        "Boutique en ligne avec paiement sécurisé",
        "Soins à réserver et à régler en ligne",
        "Rendez-vous pour les ateliers",
        "Caisse et stock synchronisés avec le site",
        "Blog et pages faciles à modifier",
      ],
    },
  },
  nicollet: {
    titre: "Remplacer un site vieux de dix ans.",
    intro:
      "Nicollet est spécialiste du chauffage, de la climatisation et de la ventilation en Ardèche. Début 2022, son site n’était pas adapté au téléphone et le mettre à jour était devenu compliqué.",
    faits: [
      { nom: "Client", valeur: "Nicollet" },
      { nom: "Lieu", valeur: "Guilherand-Granges (Ardèche)" },
      { nom: "Refonte", valeur: "2022" },
    ],
    site: { texte: "nicollet-chauffage.com", href: "https://nicollet-chauffage.com/" },
    suivi: {
      titre: "Un site fait pour durer.",
      texte:
        "Les objectifs de départ ont été atteints. Une maintenance régulière permet maintenant au site d’évoluer au fil du temps.",
      points: [
        "Lecture confortable sur téléphone et tablette",
        "Textes et images faciles à modifier",
        "Pages optimisées pour les moteurs de recherche",
        "Maintenance régulière",
      ],
    },
  },
  fulkit: {
    titre: "Reprendre une boutique que nous n’avions pas créée.",
    intro:
      "Fulkit vend des skates et des rollers, en magasin et en ligne. Fin 2021, son gérant, Pierre Gamby, cherchait un prestataire réactif, qui s’intéresse vraiment à sa boutique.",
    faits: [
      { nom: "Client", valeur: "Fulkit Rider Shop" },
      { nom: "Lieu", valeur: "Le Fontanil-Cornillon (Isère)" },
      { nom: "Ensemble depuis", valeur: "Fin 2021" },
      { nom: "Technique", valeur: "PrestaShop" },
    ],
    site: { texte: "fulkit-skateboards.com", href: "https://fulkit-skateboards.com/" },
    suivi: {
      titre: "Faire avec l’existant.",
      texte:
        "Une autre agence avait fait la refonte. Nous assurons depuis la maintenance technique et les évolutions du site.",
      points: [
        "Correction des anomalies",
        "Visibilité dans les moteurs de recherche",
        "Conseil pour choisir la bonne formule d’hébergement",
        "Évolutions selon les besoins",
      ],
    },
  },
  resulgence: {
    titre: "Trois métiers réunis autour d’un même site.",
    intro:
      "Résulgence accompagne les TPE et les PME qui se créent, se transmettent ou s’engagent dans une démarche RSE. Elsi Concept a dessiné son site, Julie Mendes l’a écrit et nous l’avons construit.",
    faits: [
      { nom: "Client", valeur: "Résulgence" },
      { nom: "Lieu", valeur: "Seyssins (Isère)" },
      { nom: "Création", valeur: "Printemps 2023" },
      { nom: "Avec", valeur: "Elsi Concept et Julie Mendes Com’" },
    ],
    site: { texte: "resulgence.fr", href: "https://resulgence.fr/" },
    suivi: {
      titre: "Léger, et toujours suivi.",
      texte:
        "Le site reste sobre, mesure Website Carbon à l’appui. Depuis sa mise en ligne, nous assurons sa maintenance et ses évolutions.",
      points: [
        "Développement sur mesure, d’après la maquette fournie",
        "Vidéos de témoignages réalisées par Christian Morel",
        "Contenus faciles à modifier",
        "Optimisation pour les moteurs de recherche",
        "Pages Partenaires et Publications ajoutées ensuite",
      ],
    },
  },
  alpes: {
    titre: "Une page pour montrer son sérieux.",
    intro:
      "Pierre-Alexis Rerolle aide les entreprises à recruter. LinkedIn lui servait à prospecter, mais il lui manquait un site qui donne confiance.",
    faits: [
      { nom: "Client", valeur: "Alpes Recrutement" },
      { nom: "Création", valeur: "Fin 2023" },
      { nom: "Format", valeur: "Presque tout sur une seule page" },
    ],
    site: { texte: "alpesrecrutement.fr", href: "https://alpesrecrutement.fr/" },
    suivi: {
      titre: "L’essentiel, de haut en bas.",
      texte:
        "Le visiteur découvre la mission, la méthode et les avis sans quitter l’accueil. Nous hébergeons aussi le site.",
      points: [
        "Présentation du fondateur en vidéo",
        "Accompagnement et méthode en détail",
        "Avis de clients",
        "Articles sur le recrutement et les ressources humaines",
        "Page consacrée au modèle DISC",
        "Formulaire de contact",
      ],
    },
  },
};

/** La fiche : les faits du récit, puis « Prestations » et « Site ». */
function fiche({ nom, categories }: Projet, recit?: Recit): Fait[] {
  const faits = [...(recit?.faits ?? [{ nom: "Client", valeur: nom }])];
  if (!recit?.sansPrestations) {
    // U+2060 : pas de retour à la ligne après le trait d'union de « E-commerce »
    faits.push({ nom: "Prestations", valeur: categories.join(", ").replace("E-c", "E-\u2060c") });
  }
  if (recit) faits.push({ nom: "Site", valeur: recit.site.texte, href: recit.site.href });
  return faits;
}

/** Textes communs à toutes les pages de projet. */
export const textesProjet = { suivant: { surtitre: "Projet suivant", action: "Voir le projet" } };

/** Contenu d'une page /portfolio/[slug]. */
export function pageProjet(projet: Projet) {
  const recit = recits[projet.id];
  return {
    presentation: {
      titre: recit?.titre ?? projet.nom,
      intro: recit?.intro ?? `${projet.fait}.`,
      manque: recit ? undefined : "[À FOURNIR : le besoin du client, ce qui a été fait, le résultat]",
      faits: fiche(projet, recit),
    },
    captures: recit?.captures,
    suivi: recit?.suivi,
    avis: avis.find((a) => a.projet === projet.id),
    suivant: {
      ...textesProjet.suivant,
      projet: projets[(projets.indexOf(projet) + 1) % projets.length],
    },
  };
}
