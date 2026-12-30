"use client";

import { useSyncExternalStore } from "react";
import { type Fete, FETES, feteDuJour } from "@/lib/fetes";

const sansAbonnement = () => () => {};

/** En développement seulement, « ?fete=noel » montre un décor hors de ses dates, jusqu'au rechargement. */
let essai: string | null = null;

function lit(): Fete | null {
  if (process.env.NODE_ENV === "development") {
    essai ??= new URLSearchParams(location.search).get("fete");
    if (essai) return FETES.find((fete) => fete === essai) ?? null;
  }
  return feteDuJour(new Date());
}

/**
 * Fête du jour, lue dans le navigateur une fois la page affichée. Le serveur
 * envoie toujours la page sans décor : elle est la même pour tout le monde.
 */
export const useFete = () => useSyncExternalStore(sansAbonnement, lit, () => null);
