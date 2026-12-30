/**
 * Référencement de toutes les pages. Chaque page.tsx appelle metadonnees() et
 * ne sait pas d'où viennent les réglages : ils sont lus par reglagesDe(), et
 * nulle part ailleurs.
 */
import type { Metadata } from "next";
import { pageIntrouvable } from "@/content/pages/introuvable";
import { reglagesSeo, type ReglageSeo } from "@/content/seo";
import { site } from "@/content/site";
import type { Visuel } from "@/types/contenus";

/**
 * Le site ne s'ouvre aux moteurs de recherche que si SITE_INDEXABLE vaut
 * « oui » pendant le build (voir README.md). Sinon, tout est en noindex.
 */
export const siteIndexable = process.env.SITE_INDEXABLE === "oui";

/** Image de partage des pages qui n'ont pas la leur. */
const imageParDefaut = { url: "/images/partage.png", width: 1200, height: 630, alt: site.titre };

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

/**
 * Adresse d'une image pour les moteurs de recherche et les réseaux sociaux, qui
 * la téléchargent depuis chez eux. Une image de Strapi passe par le site : le
 * back-office peut n'être joignable que depuis le serveur.
 */
export function adresseImage(src: string): string {
  if (src.startsWith("/")) return adresseComplete(src);
  return adresseComplete(`/_next/image?${new URLSearchParams({ url: src, w: "1200", q: "80" })}`);
}

/** Ce que la page sait d'elle-même : sert à calculer les champs laissés vides. */
interface ContenuPage {
  adresse: string;
  titre: string;
  description: string;
  /** Photo du contenu (projet, article). Sans elle, l'image par défaut est partagée */
  image?: Visuel | null;
  article?: { publieLe: string | null; auteur: string | null };
  /** Champs apportés par le contenu lui-même (article de Strapi). Ils passent devant ceux de la page. */
  seo?: Omit<ReglageSeo, "masquer">;
}

/** Tout ce que l'on dit d'une page aux moteurs de recherche et aux réseaux sociaux. */
export async function metadonnees({
  adresse,
  titre,
  description,
  image,
  article,
  seo,
}: ContenuPage): Promise<Metadata> {
  const page = await reglagesDe(adresse);
  const ouverte = siteIndexable && !(await estMasquee(adresse));
  const choix = (champ: Exclude<keyof ReglageSeo, "masquer">) => seo?.[champ] || page[champ];

  const reference = choix("canonicalUrl") || adresse;
  const photo = choix("shareImage") || image?.src;
  const partage = {
    title: choix("metaTitle") || titre,
    description: choix("metaDescription") || description,
    images: [photo ? { url: adresseImage(photo), alt: titre } : imageParDefaut],
  };

  return {
    title: { absolute: choix("metaTitle") || (adresse === "/" ? titre : `${titre} – ${site.nom}`) },
    description: partage.description,
    alternates: { canonical: reference },
    robots: ouverte ? { index: true, follow: true, "max-image-preview": "large" } : { index: false },
    openGraph: {
      ...partage,
      siteName: site.nom,
      locale: "fr_FR",
      url: reference,
      ...(article
        ? { type: "article", publishedTime: article.publieLe ?? undefined, authors: article.auteur ?? undefined }
        : { type: "website" }),
    },
    twitter: { ...partage, card: "summary_large_image" },
  };
}

/** La page 404, et les fiches demandées qui n'existent pas. Next y ajoute lui-même « noindex ». */
export const metadonneesIntrouvable: Metadata = { title: { absolute: `${pageIntrouvable.nom} – ${site.nom}` } };
