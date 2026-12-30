/** Mentions légales, CGV et politique de confidentialité. */
import "server-only";
import { cgv } from "@/content/legales/cgv";
import { mentionsLegales } from "@/content/legales/mentions-legales";
import { confidentialite } from "@/content/legales/politique-de-confidentialite";
import { reglagesSeo } from "@/content/seo";
import type { PageLegale } from "@/types/contenus";
import type { PageLegaleStrapi } from "@/types/strapi";
import { SEO, seo } from "./champs";
import { lisFiches } from "./lecture";

const locales = [mentionsLegales, cgv, confidentialite];

/** Les pages légales en ligne. */
export async function lisPagesLegales(): Promise<PageLegale[]> {
  const fiches = await lisFiches<PageLegaleStrapi>("pages-legales", { populate: { seo: SEO } });
  if (!fiches) return locales.map((page) => ({ ...page, seo: reglagesSeo[page.adresse] ?? {} }));
  return fiches
    .filter(({ adresse }) => locales.some((page) => page.adresse === adresse))
    .map((fiche) => ({
      nom: fiche.nom,
      adresse: fiche.adresse,
      misAJour: fiche.misAJour ?? "",
      texte: fiche.texte ?? "",
      seo: seo(fiche.seo),
    }));
}

/** Une page légale, ou undefined si elle n'est pas publiée. */
export async function lisPageLegale(adresse: string): Promise<PageLegale | undefined> {
  return (await lisPagesLegales()).find((page) => page.adresse === adresse);
}
