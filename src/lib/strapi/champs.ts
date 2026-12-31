/** Champs communs à plusieurs types : ce qu'il faut demander à Strapi, et comment le lire. */
import { reglagesSeo } from "@/content/seo";
import type { LienTexte, Point, ReglageSeo, Visuel } from "@/types/contenus";
import type { LienStrapi, MediaStrapi, PointStrapi, SeoStrapi } from "@/types/strapi";
import { adresseMedia } from "./client";
import { sansMentions } from "./mentions";

/** À mettre dans `populate` pour recevoir une image. */
export const VISUEL = { fields: ["url", "alternativeText", "width", "height", "updatedAt"] };

/** À mettre dans `populate` pour recevoir le bloc « Référencement ». */
export const SEO = { populate: { shareImage: VISUEL } };

export function visuel(media: MediaStrapi | null | undefined): Visuel | null {
  if (!media) return null;
  return {
    // Un fichier remplacé dans la médiathèque garde son adresse : la date fait voir le nouveau
    src: `${adresseMedia(media.url)}?v=${Date.parse(media.updatedAt)}`,
    alt: media.alternativeText ?? "",
    largeur: media.width ?? undefined,
    hauteur: media.height ?? undefined,
  };
}

/** Plusieurs images, dans l'ordre choisi. */
export function visuels(medias: MediaStrapi[] | null | undefined): Visuel[] {
  return (medias ?? []).flatMap((media) => visuel(media) ?? []);
}

/** Un lien n'existe qu'avec son texte et son adresse. */
export function lien(champ: LienStrapi | null | undefined): LienTexte | null {
  return champ?.texte && champ.adresse ? { texte: champ.texte, href: champ.adresse } : null;
}

/**
 * Garde ce qui a tous ces textes. Une fiche sans nom ou un point sans texte
 * n'est pas prêt : il ne se montre pas à moitié.
 */
export function complets<T>(liste: T[], ...champs: (keyof T)[]): T[] {
  return liste.filter((element) => champs.every((champ) => element[champ]));
}

export function points(champ: PointStrapi[] | null | undefined): Point[] {
  return complets(champ ?? [], "titre", "texte").map(({ titre, texte }) => ({ titre, texte: texte ?? "" }));
}

/** Champ texte où chaque ligne compte pour une entrée. */
export function lignes(champ: string | null | undefined): string[] {
  return (champ ?? "").split("\n").map((ligne) => ligne.trim()).filter(Boolean);
}

export function seo(champ: SeoStrapi | null | undefined): ReglageSeo {
  return champ ? { ...champ, shareImage: visuel(champ.shareImage)?.src } : {};
}

/** Les mêmes réglages dans src/content. */
export function seoLocal(adresse: string): ReglageSeo {
  return sansMentions(reglagesSeo[adresse] ?? {});
}

/** Du premier au dernier. Une fiche sans ordre va à la fin. */
export function rangees<T extends { ordre: number | null }>(fiches: T[]): T[] {
  return fiches.toSorted((a, b) => (a.ordre ?? Infinity) - (b.ordre ?? Infinity) || 0);
}
