/**
 * Données attendues par src/lib/strapi/team.ts (membres d'équipe saisis dans Strapi).
 *
 * La page Équipe utilise src/content/equipe.ts. Ce fichier garde seulement le
 * format de carte et les valeurs de repli dont la requête Strapi a besoin, pour
 * pouvoir la rebrancher plus tard sans la réécrire.
 */
import type { StrapiMedia } from "@/types/strapi";
import { equipe, partenaires, type Membre } from "./equipe";

export interface TeamCardMember {
  firstName: string;
  fullName: string;
  role: string;
  bio: string;
  /** Photo Strapi (null : utiliser localPhoto) */
  photo: StrapiMedia | null;
  localPhoto?: string;
  /** Photo de dernier recours ("" : aucune) */
  placeholder: string;
}

/** Emmanuel a son propre bloc : team.ts le retire de la liste grâce à ce nom. */
export const siteConfig = { contact: { fullName: equipe[0].nom } };

function enCarte(membre: Membre): TeamCardMember {
  return {
    firstName: membre.nom.split(" ")[0],
    fullName: membre.nom,
    role: membre.role,
    bio: "",
    photo: null,
    localPhoto: membre.photo,
    placeholder: "",
  };
}

export const fallbackTeam: TeamCardMember[] = equipe.slice(1).map(enCarte);
export const fallbackPartners: TeamCardMember[] = partenaires.map(enCarte);

/** Aucune photo d'exemple : une photo manquante reste vide. */
export const exampleImages = { portraits: [""] };

export function pick(list: string[], index: number): string {
  return list[index % list.length];
}
