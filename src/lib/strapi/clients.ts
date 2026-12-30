/** Logos et avis de clients. */
import "server-only";
import * as local from "@/content/avis";
import { logosClients } from "@/content/clients";
import { visuelLocal } from "@/lib/visuels";
import type { Avis, LogoClient } from "@/types/contenus";
import type { AvisStrapi, LogoStrapi } from "@/types/strapi";
import { rangees, VISUEL, visuel } from "./champs";
import { lisFiches } from "./lecture";
import { lisProjets } from "./projets";

/** Une fiche sans image n'a rien à montrer : elle est passée. */
export async function lisLogos(): Promise<LogoClient[]> {
  const fiches = await lisFiches<LogoStrapi>("logo-clients", { populate: { image: VISUEL } });
  if (!fiches) return logosClients.map(({ id, nom, image }) => ({ id, nom, image: visuelLocal(image, nom) }));
  return rangees(fiches).flatMap(({ documentId, nom, image }) => {
    const logo = visuel(image);
    return logo ? { id: documentId, nom, image: logo } : [];
  });
}

export async function lisAvis(): Promise<Avis[]> {
  const fiches = await lisFiches<AvisStrapi>("avis-clients", {
    populate: { logo: VISUEL, projet: { fields: ["slug"] } },
  });
  const avis = fiches ? rangees(fiches).map(depuisStrapi) : local.avis.map(depuisLocal);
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
