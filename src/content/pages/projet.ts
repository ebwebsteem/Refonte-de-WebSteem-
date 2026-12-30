import { avis } from "../avis";
import { projets, type Projet } from "../projets";

/** Une ligne de la fiche : « Client », « Prestations »… */
export interface Fait {
  nom: string;
  valeur: string;
}

/** Récit complet d'un projet. Un projet sans récit garde sa mention [À FOURNIR]. */
interface Recit {
  titre: string;
  intro: string;
  faits: Fait[];
  captures: { src: string; alt: string }[];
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
};

/** Contenu d'une page /portfolio/[slug]. */
export function pageProjet(projet: Projet) {
  const recit = recits[projet.id];
  return {
    presentation: {
      titre: recit?.titre ?? projet.nom,
      intro: recit?.intro ?? `${projet.fait}.`,
      manque: recit ? undefined : "[À FOURNIR : le besoin du client, ce qui a été fait, le résultat]",
      faits: recit?.faits ?? [
        { nom: "Client", valeur: projet.nom },
        { nom: "Prestations", valeur: projet.categories.join(", ") },
      ],
    },
    captures: recit?.captures,
    suivi: recit?.suivi,
    avis: avis.find((a) => a.projet === projet.id),
    suivant: {
      surtitre: "Projet suivant",
      action: "Voir le projet",
      projet: projets[(projets.indexOf(projet) + 1) % projets.length],
    },
  };
}
