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

export const cgv: PageLegale = {
  nom: "Conditions générales de vente",
  adresse: "/cgv",
  parties: [
    { titre: "Objet" },
    { titre: "Commandes" },
    { titre: "Prix et paiement" },
    { titre: "Livraison" },
    { titre: "Responsabilité" },
    { titre: "Litiges" },
  ],
};

export const confidentialite: PageLegale = {
  nom: "Politique de confidentialité",
  adresse: "/politique-de-confidentialite",
  parties: [
    { titre: "Données collectées" },
    { titre: "Utilisation" },
    { titre: "Durée de conservation" },
    { titre: "Vos droits" },
    { titre: "Cookies" },
  ],
};
