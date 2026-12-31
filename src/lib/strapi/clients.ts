/** Logos et avis de clients. */
import "server-only";
import * as local from "@/content/avis";
import { logosClients } from "@/content/clients";
import { visuelLocal } from "@/lib/visuels";
import type { Avis, LogoClient } from "@/types/contenus";
import type { AvisStrapi, LogoStrapi } from "@/types/strapi";
import { complets, rangees, VISUEL, visuel } from "./champs";
import { lisFiches } from "./lecture";
import { sansMentions } from "./mentions";
import { lisProjets } from "./projets";

/** Une fiche sans nom ou sans image est passée. */
export async function lisLogos(): Promise<LogoClient[]> {
  const fiches = await lisFiches<LogoStrapi>("logo-clients", { populate: { image: VISUEL } });
  if (!fiches) {
    return complets(sansMentions(logosClients), "nom").map(({ id, nom, image }) => ({
      id,
      nom,
      image: visuelLocal(image, nom),
    }));
  }
  return rangees(complets(fiches, "nom")).flatMap(({ documentId, nom, image }) => {
    const logo = visuel(image);
    return logo ? { id: documentId, nom, image: logo } : [];
  });
}

export async function lisAvis(): Promise<Avis[]> {
  const fiches = await lisFiches<AvisStrapi>("avis-clients", {
    populate: { logo: VISUEL, projet: { fields: ["slug"] } },
  });
  const tous = fiches ? rangees(fiches).map(depuisStrapi) : sansMentions(local.avis).map(depuisLocal);
  const avis = complets(tous, "nom", "texte");
  // Un avis ne mène pas vers un projet dépublié
  const projets = new Set((await lisProjets()).map(({ id }) => id));
  return avis.map((un) => (projets.has(un.projet) ? un : { ...un, projet: "" }));
}

function depuisStrapi({ documentId, nom, role, texte, logo, projet }: AvisStrapi): Avis {
  return { id: documentId, nom, role: role ?? "", texte, logo: visuel(logo), projet: projet?.slug ?? "" };
}

function depuisLocal({ nom, role, texte, logo, projet }: local.Avis): Avis {
  return { id: nom, nom, role, texte, logo: visuelLocal(logo), projet: projet ?? "" };
}
