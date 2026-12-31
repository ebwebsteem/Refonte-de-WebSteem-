/**
 * Envoi des demandes des visiteurs à Strapi, avec un jeton qui ne sait faire que
 * ça : il ne lit rien. Une demande contient des données personnelles : rien
 * d'elle ne va dans les journaux, et aucune copie n'est gardée ici.
 */
import "server-only";
import { DELAI, STRAPI_URL } from "./client";

/** « partie » seulement si Strapi confirme l'enregistrement. */
export async function envoieAStrapi(
  chemin: "/api/demandes" | "/api/demandes/creneau",
  corps: Record<string, string>,
): Promise<"partie" | "panne" | "perimee"> {
  const jeton = process.env.STRAPI_DEMANDES_TOKEN;
  if (!jeton) {
    console.error("[Demandes] STRAPI_DEMANDES_TOKEN est vide : aucune demande ne peut partir");
    return "panne";
  }
  try {
    const reponse = await fetch(`${STRAPI_URL}${chemin}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${jeton}`, "Content-Type": "application/json" },
      body: JSON.stringify(corps),
      signal: AbortSignal.timeout(DELAI),
    });
    if (reponse.status === 410) return "perimee";
    if (reponse.ok && (await reponse.json()).data?.enregistree === true) return "partie";
    // 401 ou 403 : jeton faux ou sans les deux droits. 400 : règles différentes ici et dans Strapi.
    console.error(`[Demandes] Strapi a répondu ${reponse.status} à ${chemin}`);
  } catch {
    console.error(`[Demandes] Strapi ne répond pas sur ${STRAPI_URL}`);
  }
  return "panne";
}
