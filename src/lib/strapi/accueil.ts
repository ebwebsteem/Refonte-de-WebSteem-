/** Page d'accueil. */
import "server-only";
import { accueil, paroles } from "@/content/accueil";
import { visuelLocal } from "@/lib/visuels";
import type { Accueil, Offre, Projet } from "@/types/contenus";
import type { AccueilStrapi } from "@/types/strapi";
import { SEO, seo, seoLocal, VISUEL, visuel, visuels } from "./champs";
import { lisLogos } from "./clients";
import { lisUnique } from "./lecture";
import { sansMentions } from "./mentions";
import { lisOffres } from "./offres";
import { projetsParId } from "./projets";

/** L'accueil reste en ligne même si sa fiche ne l'est pas : il n'a alors plus de textes à lui. */
export async function lisAccueil(): Promise<Accueil> {
  const fiche = await lisUnique<AccueilStrapi>("accueil", {
    populate: {
      ouverture: { populate: { photo: VISUEL, ecrans: VISUEL } },
      logos: { populate: { logos: { fields: ["documentId"] } } },
      services: true,
      projets: { populate: { projets: { fields: ["slug"] } } },
      equipe: true,
      avis: { populate: { photo: VISUEL } },
      capCroissance: { populate: { offre: { fields: ["slug"] } } },
      blog: true,
      fin: true,
      seo: SEO,
    },
  });
  return fiche === undefined ? depuisLocal() : depuisStrapi(fiche ?? {});
}

async function depuisStrapi(fiche: Partial<AccueilStrapi>): Promise<Accueil> {
  const { ouverture, services, projets, equipe, avis, capCroissance, blog, fin } = fiche;
  const [logos, choix, offre] = await Promise.all([
    logosParId((fiche.logos?.logos ?? []).map(({ documentId }) => documentId)),
    projetsParId((projets?.projets ?? []).map(({ slug }) => slug)),
    offreParId(capCroissance?.offre?.slug),
  ]);
  return {
    ouverture: {
      titre: ouverture?.titre ?? "",
      intro: ouverture?.intro ?? "",
      lien: ouverture?.texteLien ?? "",
      photo: visuel(ouverture?.photo),
      ecrans: visuels(ouverture?.ecrans),
      recit: {
        titre: ouverture?.recitTitre ?? "",
        texte: ouverture?.recitTexte ?? "",
        lien: ouverture?.recitLien ?? "",
      },
    },
    logos,
    services: { titre: services?.titre ?? "" },
    projets: { titre: projets?.titre ?? "", choix },
    equipe: {
      titre: equipe?.titre ?? "",
      agence: equipe?.titreAgence ?? "",
      partenaires: equipe?.titrePartenaires ?? "",
      lien: equipe?.texteLien ?? "",
    },
    avis: { titre: avis?.titre ?? "", photo: visuel(avis?.photo) },
    capCroissance: offre && {
      titre: capCroissance?.titre || offre.titre,
      texte: capCroissance?.texte ?? "",
      lien: capCroissance?.texteLien ?? "",
      offre,
    },
    blog: { titre: blog?.titre ?? "", lien: blog?.texteLien ?? "" },
    fin: { titre: fin?.titre ?? "", texte: fin?.texte ?? "" },
    seo: seo(fiche.seo),
  };
}

async function depuisLocal(): Promise<Accueil> {
  const { ouverture, logos, services, projets, equipe, capCroissance, blog, final } = sansMentions(accueil);
  const { titre, photo } = sansMentions(paroles);
  const { lien } = capCroissance;
  const choix: Projet[] = await projetsParId(projets.choix.map(({ projet }) => projet.id));
  const offre = await offreParId(lien.href.replace("/offres/", ""));
  return {
    ouverture: {
      titre: ouverture.titre,
      intro: ouverture.intro,
      lien: ouverture.lien.texte,
      photo: visuelLocal(ouverture.photo),
      ecrans: ouverture.ecrans.map((ecran) => visuelLocal(ecran)),
      recit: { titre: ouverture.recit.titre, texte: ouverture.recit.texte, lien: ouverture.recit.action.texte },
    },
    logos: await logosParId(logos.map(({ id }) => id)),
    services,
    projets: { titre: projets.titre, choix },
    equipe: { ...equipe, lien: equipe.lien.texte },
    avis: { titre, photo: visuelLocal(photo.src, photo.alt) },
    capCroissance: offre && { titre: capCroissance.titre, texte: capCroissance.texte, lien: lien.texte, offre },
    blog: { titre: blog.titre, lien: blog.lien.texte },
    fin: { titre: final.titre, texte: final.texte },
    seo: seoLocal("/"),
  };
}

async function logosParId(ids: string[]) {
  const logos = await lisLogos();
  return ids.flatMap((id) => logos.find((logo) => logo.id === id) ?? []);
}

async function offreParId(id: string | undefined): Promise<Offre | null> {
  return (await lisOffres()).find((offre) => offre.id === id) ?? null;
}
