/** Les douze projets présentés : /portfolio et /portfolio/[id]. */
export interface Projet {
  id: string;
  nom: string;
  /** Ce qui a été fait, en une ligne */
  fait: string;
  categories: string[];
  image: string;
  /** Proportions de l'image dans le mur des projets (largeur / hauteur) */
  ratio: number;
  /** Image sur fond blanc : elle est fondue dans l'aplat et montrée en entier */
  fondu?: boolean;
}

export const projets: Projet[] = [
  {
    id: "caf",
    nom: "Club Alpin Français Grenoble Isère",
    fait: "Reprise du site, maintenance, réservation en ligne",
    categories: ["Maintenance", "Réservation en ligne", "Site vitrine"],
    image: "/images/p-caf.webp",
    ratio: 0.865,
  },
  {
    id: "foulards",
    nom: "CB Foulards",
    fait: "Refonte de la boutique en ligne",
    categories: ["Accompagnement", "Hébergement", "Maintenance", "Référencement", "E-commerce"],
    image: "/images/p-foulards.webp",
    ratio: 0.843,
  },
  {
    id: "siladen",
    nom: "Siladen",
    fait: "Référencement naturel",
    categories: ["Référencement"],
    image: "/images/p-siladen.webp",
    ratio: 1.333,
  },
  {
    id: "caldo",
    nom: "Caldo Torréfaction",
    fait: "Refonte de la boutique en ligne",
    categories: ["Accompagnement", "Maintenance", "Référencement", "E-commerce"],
    image: "/images/p-caldo.webp",
    ratio: 0.865,
    fondu: true,
  },
  {
    id: "vraac",
    nom: "VRaAC",
    fait: "Création du site du média",
    categories: ["Hébergement", "Maintenance", "Site vitrine"],
    image: "/images/p-vraac.webp",
    ratio: 0.67,
  },
  {
    id: "colline",
    nom: "La Colline",
    fait: "Création du site, réservation en ligne",
    categories: ["Hébergement", "Maintenance", "Référencement", "Réservation en ligne", "Site vitrine"],
    image: "/images/p-colline.webp",
    ratio: 0.865,
  },
  {
    id: "ez",
    nom: "EZProduction",
    fait: "Refonte du site, référencement",
    categories: ["Référencement", "Site vitrine"],
    image: "/images/p-ez.webp",
    ratio: 1.048,
  },
  {
    id: "cristal",
    nom: "L’Univers Cristallin",
    fait: "Création de la boutique en ligne",
    categories: ["Accompagnement", "Réservation en ligne", "E-commerce", "Site vitrine"],
    image: "/images/p-cristal.webp",
    ratio: 1.056,
  },
  {
    id: "nicollet",
    nom: "Nicollet",
    fait: "Refonte du site, référencement",
    categories: ["Maintenance", "Référencement", "Site vitrine"],
    image: "/images/p-nicollet.webp",
    ratio: 0.67,
  },
  {
    id: "fulkit",
    nom: "Fulkit Rider Shop",
    fait: "Maintenance de la boutique en ligne",
    categories: ["Maintenance", "E-commerce"],
    image: "/images/p-fulkit.webp",
    ratio: 1.34,
    fondu: true,
  },
  {
    id: "resulgence",
    nom: "Résulgence",
    fait: "Création du site, accompagnement",
    categories: ["Accompagnement", "Maintenance", "Référencement", "Site vitrine"],
    image: "/images/p-resulgence.webp",
    ratio: 0.865,
  },
  {
    id: "alpes",
    nom: "Alpes Recrutement",
    fait: "Création du site, hébergement",
    categories: ["Hébergement", "Site vitrine"],
    image: "/images/p-alpes.webp",
    ratio: 1.048,
  },
];

/** Retrouve des projets par leur identifiant, dans l'ordre demandé. */
export function projetsParId(ids: string[]): Projet[] {
  return ids.flatMap((id) => projets.find((p) => p.id === id) ?? []);
}
