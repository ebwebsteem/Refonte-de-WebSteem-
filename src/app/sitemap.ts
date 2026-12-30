import type { MetadataRoute } from "next";
import { adressesDuSite } from "@/lib/plan";
import { adresseComplete, estMasquee } from "@/lib/seo";

/** /sitemap.xml : les pages de /plan-du-site, puis le blog. Une nouvelle fiche y arrive donc toute seule. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return (await adressesDuSite())
    .filter(({ adresse }) => !estMasquee(adresse))
    .map(({ adresse, date }) => ({ url: adresseComplete(adresse), lastModified: date || undefined }));
}
