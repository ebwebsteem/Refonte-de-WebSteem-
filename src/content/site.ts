/** Coordonnées et réglages communs à tout le site. */
export const site = {
  nom: "WebSteem",
  url: "https://websteem.com",
  titre: "WebSteem, agence web à Grenoble et Saint-Cyr-sur-Mer",
  description:
    "WebSteem accompagne les PME, les commerçants et les associations, à Grenoble, à Saint-Cyr-sur-Mer et partout en France en visio.",
  email: "contact@websteem.com",
  telephone: { texte: "06 78 28 19 27", international: "+33 (0)6 78 28 19 27", href: "tel:+33678281927" },
  /** Adresses complètes : les mêmes que dans legales/mentions-legales.ts */
  bureaux: [
    {
      ville: "Grenoble",
      departement: "Isère",
      rue: "115 cours de la Libération et du Général de Gaulle",
      codePostal: "38100",
    },
    {
      ville: "Saint-Cyr-sur-Mer",
      departement: "Var",
      rue: "147 allée des Églantines",
      codePostal: "83270",
    },
  ],
  tva: "FR68 884 210 535",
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
