/**
 * Lecture des fiches publiées dans Strapi. Tout le site passe par ici.
 *
 * - Strapi répond : il fait foi, même s'il ne renvoie rien.
 * - Strapi est éteint pendant un build : les lectures rendent undefined, et
 *   l'appelant prend le contenu de src/content à la place.
 * - Strapi est éteint quand le site tourne : la dernière bonne réponse ressert.
 *   S'il n'y en a pas, l'erreur remonte et Next garde en ligne la dernière bonne
 *   version de la page. src/content ne revient jamais sur un site en route.
 */
import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { ReponseFiche, ReponseFiches } from "@/types/strapi";
import { ErreurStrapi, interroge } from "./client";

/** Ce que l'on demande à Strapi, avec les mots de son API : `{ populate: { image: true }, sort: "ordre" }`. */
export type Question = { [cle: string]: Valeur };
type Valeur = string | number | boolean | readonly Valeur[] | Question;

/** `{ populate: { image: true } }` → « populate[image]=true ». */
function parametres(valeur: Valeur, nom = ""): [string, string][] {
  if (typeof valeur !== "object") return [[nom, String(valeur)]];
  return Object.entries(valeur).flatMap(([cle, suite]) => parametres(suite, nom ? `${nom}[${cle}]` : cle));
}

/** Pendant un build, et sur l'ordinateur d'un développeur, src/content remplace un Strapi éteint. */
export const secoursPermis =
  process.env.NODE_ENV !== "production" || process.env.NEXT_PHASE === "phase-production-build";

/** Dernière bonne réponse à chaque question, tant que le site tourne. */
const memoire = globalThis as { reponsesStrapi?: Map<string, unknown> };
const dernieres = (memoire.reponsesStrapi ??= new Map());

/** Rend undefined si Strapi ne répond pas et que src/content peut le remplacer. */
async function reponse(adresse: string): Promise<unknown> {
  "use cache";
  cacheLife("strapi");
  cacheTag("strapi");
  try {
    const lue = await interroge(adresse);
    dernieres.set(adresse, lue);
    return lue;
  } catch (erreur) {
    // Une page unique non publiée. Ce n'est pas une panne : la réponse est « rien ».
    if (await estNonPubliee(adresse, erreur)) return { data: null };
    console.error("[Strapi]", erreur instanceof Error ? erreur.message : erreur);
    if (dernieres.has(adresse)) return dernieres.get(adresse);
    if (secoursPermis) return undefined;
    throw erreur;
  }
}

/**
 * Strapi répond 404 pour une page unique non publiée, mais aussi pour un type
 * qu'il ne connaît pas (back-office pas encore mis à jour). Un champ inventé les
 * départage : un type connu le refuse par un 400.
 */
async function estNonPubliee(adresse: string, erreur: unknown): Promise<boolean> {
  if (!(erreur instanceof ErreurStrapi) || erreur.code !== 404) return false;
  try {
    await interroge(`${adresse.split("?")[0]}?fields[0]=inconnu`);
  } catch (refus) {
    return refus instanceof ErreurStrapi && refus.code === 400;
  }
  return false;
}

function adresseApi(type: string, question: Question): string {
  return `/api/${type}?${new URLSearchParams(parametres(question))}`;
}

/** Une page de fiches, avec le nombre total de pages. `lit` remplace la lecture en cache là où Next n'en a pas. */
export async function lisPage<T>(
  type: string,
  question: Question,
  lit: (adresse: string) => Promise<unknown> = reponse,
): Promise<ReponseFiches<T> | undefined> {
  return (await lit(adresseApi(type, question))) as ReponseFiches<T> | undefined;
}

/** Toutes les fiches d'un type. Strapi en donne 100 au plus par réponse. */
export async function lisFiches<T>(
  type: string,
  question: Question = {},
  lit?: (adresse: string) => Promise<unknown>,
): Promise<T[] | undefined> {
  const lisLaPage = (page: number) => lisPage<T>(type, { ...question, pagination: { page, pageSize: 100 } }, lit);
  const premiere = await lisLaPage(1);
  if (!premiere) return undefined;
  const nombre = premiere.meta.pagination?.pageCount ?? 1;
  const suite = await Promise.all(Array.from({ length: nombre - 1 }, (_, i) => lisLaPage(i + 2)));
  return [premiere, ...suite].flatMap((page) => page?.data ?? []);
}

/** Une page unique (accueil, réglages…), ou null si elle n'est pas publiée. */
export async function lisUnique<T>(type: string, question: Question = {}): Promise<T | null | undefined> {
  const lue = (await reponse(adresseApi(type, question))) as ReponseFiche<T> | undefined;
  return lue && lue.data;
}
