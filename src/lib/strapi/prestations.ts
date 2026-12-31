/** Prestations : les filtres de la page Projets. */
import "server-only";
import { pageProjets } from "@/content/pages/projets";
import type { ResumeProjet } from "@/types/contenus";
import type { PrestationStrapi } from "@/types/strapi";
import { rangees } from "./champs";
import { lisFiches } from "./lecture";
import { sansMentions } from "./mentions";

/** Les prestations d'au moins un de ces projets : un filtre ne mène jamais à une liste vide. */
export async function lisFiltres(projets: ResumeProjet[]): Promise<string[]> {
  const fiches = await lisFiches<PrestationStrapi>("prestations");
  const noms = fiches ? rangees(fiches).map(({ nom }) => nom) : sansMentions(pageProjets.filtres);
  return noms.filter((nom) => projets.some(({ categories }) => categories.includes(nom)));
}
