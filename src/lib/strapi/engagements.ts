/** Page /engagements-rse. */
import "server-only";
import { pageEngagements } from "@/content/pages/engagements";
import { visuelLocal } from "@/lib/visuels";
import type { PageEngagements } from "@/types/contenus";
import type { PageEngagementsStrapi } from "@/types/strapi";
import { points, SEO, seo, seoLocal, VISUEL, visuel } from "./champs";
import { lisUnique } from "./lecture";
import { sansMentions } from "./mentions";

/** La page, ou null si elle n'est pas publiée. */
export async function lisPageEngagements(): Promise<PageEngagements | null> {
  const fiche = await lisUnique<PageEngagementsStrapi>("page-engagements", {
    populate: { listeImage: VISUEL, points: true, seo: SEO },
  });
  if (fiche === null) return null;
  if (!fiche) {
    const { liste, ...textes } = sansMentions(pageEngagements);
    return {
      ...textes,
      liste: { ...liste, image: visuelLocal(liste.image), points: points(liste.points) },
      seo: seoLocal("/engagements-rse"),
    };
  }
  const nom = fiche.nom || pageEngagements.nom;
  return {
    nom,
    titre: fiche.titre || nom,
    intro: fiche.intro ?? "",
    raison: { surtitre: fiche.raisonTitre ?? "", texte: fiche.raisonTexte ?? "" },
    liste: {
      titre: fiche.listeTitre ?? "",
      image: visuel(fiche.listeImage),
      points: points(fiche.points),
    },
    seo: seo(fiche.seo),
  };
}
