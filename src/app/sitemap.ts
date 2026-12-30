import type { MetadataRoute } from "next";
import { cgv } from "@/content/legales/cgv";
import { mentionsLegales } from "@/content/legales/mentions-legales";
import { confidentialite } from "@/content/legales/politique-de-confidentialite";
import { pagePlan } from "@/content/pages/plan";
import { getCategories, getTousLesArticles } from "@/lib/articles";
import { adresseComplete, estMasquee } from "@/lib/seo";

/** Une page, et sa date quand elle en a une vraie. */
type PageDuPlan = { adresse: string; date?: string | null };

/**
 * /sitemap.xml : les pages de /plan-du-site, puis le blog. Une page ajoutée à
 * src/content/pages/plan.ts arrive donc ici toute seule.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, categories] = await Promise.all([getTousLesArticles(), getCategories()]);
  const legales = [mentionsLegales, cgv, confidentialite];

  const pages: PageDuPlan[] = [
    ...pagePlan.colonnes
      .flatMap(({ liens }) => liens)
      .map(({ href }) => ({ adresse: href, date: legales.find((page) => page.adresse === href)?.misAJour })),
    { adresse: "/plan-du-site" },
    ...articles.map(({ slug, publieLe }) => ({ adresse: `/blog/${slug}`, date: publieLe })),
    ...categories.map(({ slug }) => ({ adresse: `/blog/categorie/${slug}` })),
  ];

  const masquees = await Promise.all(pages.map(({ adresse }) => estMasquee(adresse)));
  return pages
    .filter((_, rang) => !masquees[rang])
    .map(({ adresse, date }) => ({ url: adresseComplete(adresse), lastModified: date ?? undefined }));
}
