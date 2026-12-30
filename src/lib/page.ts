import type { Metadata } from "next";
import { site } from "@/content/site";
import { metadonnees, metadonneesIntrouvable } from "./seo";
import { lisPageLegale } from "./strapi/legales";
import { lisTextes } from "./strapi/pages";

/** Titre, description et partage d'une page dont les textes sont dans « Textes des pages ». */
export async function metadonneesPage(adresse: string): Promise<Metadata> {
  const page = await lisTextes(adresse);
  if (!page) return metadonneesIntrouvable;
  return metadonnees({ adresse, titre: page.nom, description: page.intro || page.titre, seo: page.seo });
}

/** Les mêmes pour une page légale. */
export async function metadonneesLegales(adresse: string): Promise<Metadata> {
  const page = await lisPageLegale(adresse);
  if (!page) return metadonneesIntrouvable;
  return metadonnees({ adresse, titre: page.nom, description: `${page.nom} du site ${site.nom}.`, seo: page.seo });
}
