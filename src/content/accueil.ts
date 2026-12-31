/** Textes et choix de la page d'accueil, dans l'ordre des sections. */
import { logosParId } from "./clients";
import { rendezVous } from "./navigation";
import { siteCapCroissance } from "./offres";
import { projetsParId } from "./projets";

const [foulards, siladen, caldo, vraac] = projetsParId(["foulards", "siladen", "caldo", "vraac"]);

/** Liens dont le texte donne un nombre. */
export const liensAccueil = {
  projets: (nombre: number) => ({
    texte: nombre > 1 ? `Voir les ${nombre} projets` : "Voir le projet",
    href: "/portfolio",
  }),
  avis: (nombre: number) => ({ texte: nombre > 1 ? `Lire les ${nombre} avis` : "Lire l’avis", href: "/references" }),
};

export const accueil = {
  ouverture: {
    titre: "Votre site, créé puis suivi par la même équipe.",
    intro:
      "WebSteem accompagne les PME, les commerçants et les associations, à Grenoble, à Saint-Cyr-sur-Mer et partout en France en visio.",
    action: rendezVous,
    lien: { texte: "Voir nos projets", href: "/portfolio" },
    photo: "/images/ouverture.webp",
    /** Sites de clients qui défilent sur l'écran de la photo */
    ecrans: [
      "/images/o-resulgence.webp",
      "/images/o-cecile.webp",
      "/images/o-nicollet.webp",
      "/images/o-fulkit.webp",
    ],
    recit: {
      titre: "On vous assure.",
      texte: "De la première idée aux mises à jour, la même équipe reste à vos côtés.",
      action: { texte: "Découvrir nos services", href: "/services" },
    },
  },
  logos: logosParId(["caf", "caldo", "nicollet", "cb", "cecile", "resul", "fulkit"]),
  services: { titre: "Huit métiers, un seul interlocuteur." },
  projets: {
    titre: "Du café, de la soie, des séminaires au lac.",
    /** Le premier prend deux colonnes et deux lignes, le deuxième deux colonnes */
    choix: [{ projet: foulards }, { projet: siladen }, { projet: caldo }, { projet: vraac }],
  },
  equipe: {
    titre: "Trois à l’agence, seize partenaires autour.",
    agence: "L’équipe WebSteem",
    partenaires: "Nos partenaires",
    lien: { texte: "Rencontrer l’équipe", href: "/equipe" },
  },
  capCroissance: {
    titre: "Cap Croissance, l’accompagnement pour vendre plus.",
    texte:
      "Des formules pour les TPE, les PME et les professions libérales qui veulent augmenter leur chiffre d’affaires.",
    site: siteCapCroissance,
    lien: { texte: "Découvrir l’offre", href: "/offres/cap-croissance" },
  },
  blog: {
    titre: "Ce qu’on explique à nos clients.",
    lien: { texte: "Lire le blog", href: "/blog" },
  },
  final: {
    titre: "On en parle ?",
    texte: "Emmanuel se fera un plaisir de vous répondre.",
  },
};

/** Les avis montrés sur l'accueil : leur titre et leur photo. */
export const paroles = {
  titre: "Ce qu’ils disent de nous.",
  photo: {
    src: "/images/p-caf.webp",
    alt: "Une adhérente du Club Alpin sur une corde, au-dessus de l’eau",
  },
};
