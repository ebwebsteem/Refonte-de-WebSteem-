/** Une page légale : ses parties, dans l'ordre. Une partie sans texte garde la mention « à reprendre ». */
export interface PageLegale {
  nom: string;
  adresse: string;
  parties: { titre: string; texte?: string }[];
}

export const aReprendre = "[Texte du site actuel à reprendre]";

export const mentionsLegales: PageLegale = {
  nom: "Mentions légales",
  adresse: "/mentions-legales",
  parties: [
    { titre: "Éditeur du site web" },
    { titre: "Création et conception" },
    { titre: "Hébergement" },
    { titre: "Crédits photos" },
    { titre: "Conditions d’utilisation" },
    { titre: "Données personnelles" },
    { titre: "Cookies" },
  ],
};
