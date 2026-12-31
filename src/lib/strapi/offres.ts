/** Offres prêtes à démarrer. */
import "server-only";
import { offres as offresLocales } from "@/content/offres";
import type { Offre } from "@/types/contenus";
import type { OffreStrapi } from "@/types/strapi";
import { complets, lien, points, rangees, SEO, seo, seoLocal } from "./champs";
import { lisFiches } from "./lecture";
import { sansMentions } from "./mentions";

/** Toutes les offres en ligne, dans l'ordre choisi. */
export async function lisOffres(): Promise<Offre[]> {
  const fiches = await lisFiches<OffreStrapi>("offres", {
    populate: { points: true, site: true, lien: true, seo: SEO },
  });
  if (fiches) return rangees(complets(fiches, "nom")).map(depuisStrapi);
  return complets(sansMentions(offresLocales), "nom").map((offre) => ({
    ...offre,
    titre: offre.titre || offre.nom,
    points: points(offre.points),
    site: offre.site ?? null,
    lien: offre.lien ?? null,
    seo: seoLocal(`/offres/${offre.id}`),
  }));
}

function depuisStrapi(fiche: OffreStrapi): Offre {
  const suite = lien(fiche.lien);
  return {
    id: fiche.slug,
    nom: fiche.nom,
    titre: fiche.titre || fiche.nom,
    intro: fiche.intro ?? "",
    points: points(fiche.points),
    site: lien(fiche.site),
    lien: suite && { ...suite, intro: fiche.annonceLien ?? "" },
    seo: seo(fiche.seo),
  };
}
