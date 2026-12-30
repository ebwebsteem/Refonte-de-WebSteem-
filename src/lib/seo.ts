/**
 * Référencement de toutes les pages. Chaque page.tsx appelle metadonnees() et
 * ne sait pas d'où viennent les réglages : ils sont lus par reglagesDe(), et
 * nulle part ailleurs.
 */
import type { Metadata } from "next";
import { pageIntrouvable } from "@/content/pages/introuvable";
import { reglagesSeo, type ReglageSeo } from "@/content/seo";
import { site } from "@/content/site";

/**
 * Le site ne s'ouvre aux moteurs de recherche que si SITE_INDEXABLE vaut
 * « oui » pendant le build (voir README.md). Sinon, tout est en noindex.
 */
export const siteIndexable = process.env.SITE_INDEXABLE === "oui";

/** Jamais dans les moteurs de recherche, même si un réglage dit le contraire. */
const toujoursMasquees = ["/espace-client"];

/**
 * Réglages saisis pour une page. Un champ vide sera calculé.
 *
 * POUR BRANCHER STRAPI, il n'y a que cette fonction à changer :
 *
 * 1. Dans Strapi, créer un type de contenu « Page » avec un champ texte unique
 *    `adresse` (« /contact ») et le composant `seo` (shared.seo), auquel on
 *    ajoute un booléen `masquer`. Autoriser « find » au jeton du site.
 * 2. Remplacer le `return` ci-dessous par la lecture de Strapi. Le `try` est
 *    nécessaire : pendant un build, une erreur sortie de « use cache » arrête tout.
 *
 *      "use cache";
 *      cacheTag("seo");
 *      try {
 *        const question = new URLSearchParams({
 *          "filters[adresse][$eq]": adresse,
 *          "populate[seo][populate]": "shareImage",
 *        });
 *        type PageStrapi = { seo?: Seo & { masquer?: boolean } };
 *        const { data } = await fetchStrapi<StrapiCollectionResponse<PageStrapi>>("/api/pages", question);
 *        cacheLife("hours");
 *        const seo = data[0]?.seo;
 *        if (seo) return { ...seo, shareImage: getStrapiMediaUrl(seo.shareImage?.url) };
 *      } catch {
 *        cacheLife("minutes"); // Strapi éteint : on réessaie vite
 *      }
 *      return reglagesSeo[adresse] ?? {};
 *
 *    `fetchStrapi` et `getStrapiMediaUrl` viennent de ./strapi/client, `Seo` et
 *    `StrapiCollectionResponse` de @/types/strapi, `cacheLife` et `cacheTag` de next/cache.
 */
async function reglagesDe(adresse: string): Promise<ReglageSeo> {
  return reglagesSeo[adresse] ?? {};
}

/** Page à garder hors des moteurs de recherche et du plan du site. */
export async function estMasquee(adresse: string): Promise<boolean> {
  return toujoursMasquees.includes(adresse) || Boolean((await reglagesDe(adresse)).masquer);
}

/** « /contact » → « https://websteem.com/contact ». */
export function adresseComplete(adresse: string): string {
  return adresse === "/" ? site.url : new URL(adresse, site.url).href;
}

/** Ce que la page sait d'elle-même : sert à calculer les champs laissés vides. */
interface ContenuPage {
  adresse: string;
  titre: string;
  description: string;
  /** Champs apportés par le contenu lui-même (article de Strapi). Ils passent devant ceux de la page. */
  seo?: Omit<ReglageSeo, "masquer">;
}

/** Titre, description, adresse de référence et accès des moteurs de recherche pour une page. */
export async function metadonnees({ adresse, titre, description, seo }: ContenuPage): Promise<Metadata> {
  const page = await reglagesDe(adresse);
  const ouverte = siteIndexable && !(await estMasquee(adresse));
  const choix = (champ: "metaTitle" | "metaDescription" | "canonicalUrl") => seo?.[champ] || page[champ];

  return {
    title: { absolute: choix("metaTitle") || (adresse === "/" ? titre : `${titre} – ${site.nom}`) },
    description: choix("metaDescription") || description,
    alternates: { canonical: choix("canonicalUrl") || adresse },
    robots: ouverte ? { index: true, follow: true, "max-image-preview": "large" } : { index: false },
  };
}

/** La page 404, et les fiches demandées qui n'existent pas. Next y ajoute lui-même « noindex ». */
export const metadonneesIntrouvable: Metadata = { title: { absolute: `${pageIntrouvable.nom} – ${site.nom}` } };
