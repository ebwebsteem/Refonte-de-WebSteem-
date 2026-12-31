import { rendezVous } from "../navigation";
import type { Offre } from "../offres";
import { prochain } from "./commun";

/** Bouton en haut de chaque offre. */
export const boutonOffre = { texte: "En parler avec Emmanuel", href: rendezVous.href };

/** Contenu d'une page /offres/[slug]. */
export function pageOffre({ titre, intro, points, site, lien }: Offre) {
  return {
    ouverture: {
      titre,
      intro,
      bouton: boutonOffre,
      site,
    },
    points: { titre: "Ce que ça comprend.", points },
    enSavoirPlus: lien && { texte: `${lien.intro}\u00a0:`, lien },
    fin: { ...prochain, titre: "Une question sur cette offre ?" },
  };
}
