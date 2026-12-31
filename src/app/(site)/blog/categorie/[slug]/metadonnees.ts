import type { Metadata } from "next";
import { site } from "@/content/site";
import { metadonnees, metadonneesIntrouvable } from "@/lib/seo";
import { lisCategories } from "@/lib/strapi/articles";
import { lisTextes } from "@/lib/strapi/pages";

/** Titre et description des pages d'une catégorie : la première, puis les suivantes. */
export async function metadonneesCategorie(slug: string, page?: string): Promise<Metadata> {
  const [categories, blog] = await Promise.all([lisCategories(), lisTextes("/blog")]);
  const categorie = categories.find((c) => c.slug === slug);
  if (!categorie || !blog) return metadonneesIntrouvable;
  const { nom } = categorie;
  return metadonnees({
    adresse: `/blog/categorie/${slug}${page ? `/page/${page}` : ""}`,
    titre: `${nom}, ${blog.nom.toLowerCase()}${page ? `, page ${page}` : ""}`,
    description: `Les articles du blog ${site.nom} dans la catégorie ${nom}.${page ? ` Page ${page}.` : ""}`,
    seo: { masquer: blog.seo.masquer },
  });
}
