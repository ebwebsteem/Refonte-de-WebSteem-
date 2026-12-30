import { projetsParId } from "../projets";
import type { Ville } from "../villes";
import { prochain } from "./commun";
import { lignesServices } from "./services";

/** Contenu d'une page /agence-web/[slug]. */
export function pageAgence({ nom, intro, texte, projets }: Ville) {
  return {
    nom: `Agence web à ${nom}`,
    titre: `Votre agence web à ${nom}.`,
    intro,
    proximite: { titre: "Près de chez vous.", texte, services: lignesServices() },
    projets: projetsParId(projets),
    fin: { ...prochain, titre: "On se rencontre ?" },
  };
}
