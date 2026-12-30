/** Coordonnées et réglages communs à tout le site. */
export const site = {
  nom: "WebSteem",
  url: "https://websteem.com",
  titre: "WebSteem, agence web à Grenoble et Saint-Cyr-sur-Mer",
  description:
    "WebSteem accompagne les PME, les commerçants et les associations, à Grenoble et à Saint-Cyr-sur-Mer.",
  email: "contact@websteem.com",
  telephone: { texte: "06 78 28 19 27", international: "+33 (0)6 78 28 19 27", href: "tel:+33678281927" },
  /** Première année du copyright ; la dernière se calcule (voir structure/PiedDePage.tsx) */
  depuis: 2020,
};

/** Comptes de l'agence. L'icône de chacun est dans structure/IconeReseau.tsx. */
export interface ReseauSocial {
  id: "linkedin" | "instagram" | "facebook" | "youtube";
  nom: string;
  href: string;
}

export const reseauxSociaux: ReseauSocial[] = [
  { id: "linkedin", nom: "LinkedIn", href: "https://www.linkedin.com/company/websteem/" },
  { id: "instagram", nom: "Instagram", href: "https://www.instagram.com/websteem/" },
  { id: "facebook", nom: "Facebook", href: "https://www.facebook.com/websteem.communication.digitale/" },
  { id: "youtube", nom: "YouTube", href: "https://www.youtube.com/@agencewebsteem" },
];
