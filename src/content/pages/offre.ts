import { rendezVous } from "../navigation";
import type { Offre } from "../offres";
import { prochain } from "./commun";

/** Contenu d'une page /offres/[slug]. */
export function pageOffre({ titre, intro, prix, points, site, lien }: Offre) {
  return {
    ouverture: {
      titre,
      intro,
      prix,
      bouton: prix
        ? { texte: "Choisir cette offre", href: "/paiement" }
        : { texte: "En parler avec Emmanuel", href: rendezVous.href },
      site,
    },
    points: { titre: "Ce que ça comprend.", points },
    enSavoirPlus: lien && { texte: `${lien.intro}\u00a0:`, lien },
    fin: { ...prochain, titre: "Une question sur cette offre ?" },
  };
}
