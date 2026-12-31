/** Mentions légales, CGV et politique de confidentialité. */
import "server-only";
import { cgv } from "@/content/legales/cgv";
import { mentionsLegales } from "@/content/legales/mentions-legales";
import { confidentialite } from "@/content/legales/politique-de-confidentialite";
import type { PageLegale } from "@/types/contenus";
import type { PageLegaleStrapi } from "@/types/strapi";
import { SEO, seo, seoLocal } from "./champs";
import { lisFiches } from "./lecture";
import { sansMentions } from "./mentions";

const locales = sansMentions([mentionsLegales, cgv, confidentialite]);
/** Le nom habituel de chaque page. Ses adresses sont celles des pages qui existent. */
const noms = Object.fromEntries(locales.map(({ adresse, nom }) => [adresse, nom]));

/** Les pages légales en ligne. */
export async function lisPagesLegales(): Promise<PageLegale[]> {
  const fiches = await lisFiches<PageLegaleStrapi>("pages-legales", { populate: { seo: SEO } });
  if (!fiches) return locales.map((page) => ({ ...page, seo: seoLocal(page.adresse) }));
  return fiches
    .filter(({ adresse }) => adresse in noms)
    .map((fiche) => ({
      nom: fiche.nom || noms[fiche.adresse],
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
