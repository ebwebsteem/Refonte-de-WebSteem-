import type { Metadata } from "next";

/** Page affichée quand l'adresse n'existe pas. */
export const pageIntrouvable = {
  titre: "Cette page n’existe pas.",
  lien: { texte: "Retour à l’accueil", href: "/" },
};

/** Le même titre dans l'onglet, quand une fiche demandée n'existe pas. */
export const metadonneesIntrouvable: Metadata = { title: "Cette page n’existe pas" };
