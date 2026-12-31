/**
 * Appels à l'API REST de Strapi. Seul lecture.ts s'en sert : les pages ne
 * manipulent ni adresse, ni jeton. Les demandes des visiteurs, elles, partent
 * par demandes.ts, avec leur propre jeton.
 *
 * « server-only » arrête le build si un composant du navigateur importe ce
 * fichier par erreur : le jeton ne peut pas quitter le serveur.
 */
import "server-only";
import { sansMentions } from "./mentions";

/** Adresse du back-office, sans barre oblique à la fin. */
export const STRAPI_URL = (process.env.STRAPI_URL ?? "http://localhost:1337").replace(/\/$/, "");

/** Au-delà, Strapi est considéré comme éteint. */
export const DELAI = 10_000;

/** Strapi a refusé la question. Sans code, il n'a pas répondu du tout. */
export class ErreurStrapi extends Error {
  constructor(
    message: string,
    readonly code?: number,
  ) {
    super(message);
    this.name = "ErreurStrapi";
  }
}

/** Pose une question à Strapi, par exemple « /api/projets?sort=ordre ». La réponse arrive sans ses mentions [À FOURNIR]. */
export async function interroge<T>(adresse: string): Promise<T> {
  const jeton = process.env.STRAPI_API_TOKEN;
  let reponse: Response;
  try {
    reponse = await fetch(`${STRAPI_URL}${adresse}`, {
      headers: jeton ? { Authorization: `Bearer ${jeton}` } : {},
      signal: AbortSignal.timeout(DELAI),
    });
  } catch {
    throw new ErreurStrapi(`Strapi ne répond pas sur ${STRAPI_URL}`);
  }
  if (!reponse.ok) {
    // 401 ou 403 : jeton absent, faux ou sans droit de lecture. 400 : question mal posée.
    throw new ErreurStrapi(`Strapi a répondu ${reponse.status} à ${adresse.split("?")[0]}`, reponse.status);
  }
  return sansMentions((await reponse.json()) as T);
}

/** Chemin d'un fichier que le navigateur lit lui-même, comme une vidéo. next.config.ts le relie à Strapi. */
export function cheminMedia(url: string): string {
  const { pathname } = new URL(url, STRAPI_URL);
  return pathname.startsWith("/uploads/") ? pathname : url;
}

/**
 * Adresse complète d'un média. Selon l'endroit, Strapi donne « /uploads/photo.jpg »
 * ou l'adresse complète vue depuis l'administration : seule la fin compte.
 */
export function adresseMedia(url: string): string {
  const chemin = cheminMedia(url);
  return chemin.startsWith("/") ? `${STRAPI_URL}${chemin}` : chemin;
}
