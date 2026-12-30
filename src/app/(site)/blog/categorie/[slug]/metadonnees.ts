import type { Metadata } from "next";
import { pageBlog } from "@/content/pages/blog";
import { site } from "@/content/site";
import { metadonnees, metadonneesIntrouvable } from "@/lib/seo";
import { lisCategories } from "@/lib/strapi/articles";

/** Titre et description des pages d'une catégorie : la première, puis les suivantes. */
export async function metadonneesCategorie(slug: string, page?: string): Promise<Metadata> {
  const categorie = (await lisCategories()).find((c) => c.slug === slug);
  if (!categorie) return metadonneesIntrouvable;
  const { nom } = categorie;
  return metadonnees({
    adresse: `/blog/categorie/${slug}${page ? `/page/${page}` : ""}`,
    titre: `${nom}, ${pageBlog.nom.toLowerCase()}${page ? `, page ${page}` : ""}`,
    description: `Les articles du blog ${site.nom} dans la catégorie ${nom}.${page ? ` Page ${page}.` : ""}`,
  });
}
