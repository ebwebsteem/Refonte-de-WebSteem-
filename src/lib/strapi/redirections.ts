/** Redirections : les anciennes adresses et leur nouvelle page. */
import "server-only";
import { notFound, permanentRedirect } from "next/navigation";
import { redirections as locales } from "@/content/redirections";
import { nouvelleAdresse, type Redirection } from "@/lib/redirections";
import type { RedirectionStrapi } from "@/types/strapi";
import { complets } from "./champs";
import { interroge } from "./client";
import { lisFiches, secoursPermis } from "./lecture";

export async function lisRedirections(): Promise<Redirection[]> {
  const fiches = await lisFiches<RedirectionStrapi>("redirections");
  return fiches ? enPaires(fiches) : Object.entries(locales);
}

function enPaires(fiches: RedirectionStrapi[]): Redirection[] {
  return complets(fiches, "ancienneAdresse", "nouvelleAdresse").map((fiche) => [
    fiche.ancienneAdresse,
    fiche.nouvelleAdresse,
  ]);
}

/**
 * Pour une page qui n'est plus en ligne : va vers sa redirection s'il y en a
 * une, sinon répond « page introuvable ».
 */
export async function introuvable(adresse: string): Promise<never> {
  const nouvelle = nouvelleAdresse(adresse, await lisRedirections());
  if (nouvelle) permanentRedirect(nouvelle);
  notFound();
}

/** Durée pendant laquelle proxy.ts garde la liste, comme les autres lectures. */
const UNE_DEMI_MINUTE = 30_000;

const garde: { liste: Redirection[]; lueLe: number; enCours?: Promise<void> } = { liste: [], lueLe: 0 };

/**
 * La même liste pour proxy.ts, qui n'a pas accès au cache de Next. Elle est
 * gardée en mémoire et relue sans faire attendre ; seule la toute première
 * lecture se fait attendre.
 */
export async function lisRedirectionsProxy(): Promise<Redirection[]> {
  if (!garde.enCours && Date.now() - garde.lueLe > UNE_DEMI_MINUTE) {
    garde.enCours = relis().finally(() => {
      garde.lueLe = Date.now();
      garde.enCours = undefined;
    });
  }
  if (garde.lueLe === 0) await garde.enCours;
  return garde.liste;
}

/** Strapi éteint : la dernière bonne liste ressert. */
async function relis(): Promise<void> {
  try {
    garde.liste = enPaires((await lisFiches<RedirectionStrapi>("redirections", {}, interroge)) ?? []);
  } catch (erreur) {
    console.error("[Strapi]", erreur instanceof Error ? erreur.message : erreur);
    if (secoursPermis && garde.lueLe === 0) garde.liste = Object.entries(locales);
  }
}
