/**
 * Référencement de toutes les pages. Chaque page.tsx appelle metadonnees() avec
 * son contenu et les réglages de sa fiche. Un réglage laissé vide est calculé.
 */
import type { Metadata } from "next";
import { pageIntrouvable } from "@/content/pages/introuvable";
import { site } from "@/content/site";
import type { ReglageSeo, Visuel } from "@/types/contenus";
import { lisReglages } from "./strapi/reglages";

/**
 * Le site ne s'ouvre aux moteurs de recherche que si SITE_INDEXABLE vaut
 * « oui » pendant le build (voir README.md). Sinon, tout est en noindex.
 */
export const siteIndexable = process.env.SITE_INDEXABLE === "oui";

/** Jamais dans les moteurs de recherche, même si un réglage dit le contraire. */
const toujoursMasquees = ["/espace-client"];

/** Page à garder hors des moteurs de recherche et du plan du site, quels que soient ses réglages. */
export function estMasquee(adresse: string): boolean {
  return toujoursMasquees.includes(adresse);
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
  /** Réglages saisis dans la fiche. Ils passent devant ce que la page calcule */
  seo?: ReglageSeo;
}

/** L'image de la page, sinon celle des réglages du site. */
async function imagesPartage(src: string | undefined, alt: string) {
  if (src) return [{ url: adresseImage(src), alt }];
  const { partage } = await lisReglages();
  if (!partage) return undefined;
  return [{ url: adresseImage(partage.src), width: partage.largeur, height: partage.hauteur, alt: partage.alt }];
}

/** Tout ce que l'on dit d'une page aux moteurs de recherche et aux réseaux sociaux. */
export async function metadonnees({
  adresse,
  titre,
  description,
  image,
  article,
  seo = {},
}: ContenuPage): Promise<Metadata> {
  const ouverte = siteIndexable && !seo.masquer && !estMasquee(adresse);
  const reference = seo.canonicalUrl || adresse;
  const partage = {
    title: seo.metaTitle || titre,
    description: seo.metaDescription || description || undefined,
    images: await imagesPartage(seo.shareImage || image?.src, titre),
  };

  return {
    title: { absolute: seo.metaTitle || (adresse === "/" ? titre : `${titre} – ${site.nom}`) },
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
