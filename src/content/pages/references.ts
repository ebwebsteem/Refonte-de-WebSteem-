import { avis } from "../avis";
import { logosClients } from "../clients";
import { prochain } from "./commun";

/** Page /references. */
export const pageReferences = {
  nom: "Références",
  titre: "Avocats, skateshops, torréfacteurs, kinés.",
  intro: "Depuis 2020, nous accompagnons des TPE, des PME, des commerçants et des associations.",
  logos: logosClients,
  avis: { titre: "Ce qu’ils en disent.", avis },
  fin: { ...prochain, titre: "Et si on parlait du vôtre ?", lien: { texte: "Voir les projets", href: "/portfolio" } },
};
