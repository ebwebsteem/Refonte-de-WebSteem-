import { membres } from "../equipe";
import { projetsParId } from "../projets";
import type { Service } from "../services";
import { prochain } from "./commun";

/** Lien de fin de page. */
export const tousLesServices = { texte: "Tous les services", href: "/services" };

/** Contenu d'une page /services/[slug]. */
export function pageService(service: Service) {
  return {
    points: { titre: "Ce que l’on fait.", points: service.points },
    equipe: { titre: "Avec qui.", gens: membres(service.equipe) },
    projets: { titre: "Déjà fait.", projets: projetsParId(service.projets) },
    fin: { ...prochain, titre: "On en parle ?", lien: tousLesServices },
  };
}
