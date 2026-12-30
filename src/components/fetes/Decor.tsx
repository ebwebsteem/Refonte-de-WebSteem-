"use client";

import { lazy, Suspense } from "react";
import type { Fete } from "@/lib/fetes";
import { useFete } from "./useFete";

/** Endroits du site qui peuvent recevoir un décor. */
export type PropsDecor =
  | { place: "ciel" | "sol" | "devant" | "neige" | "fin" | "titre" | "paroles" | "pied" | "traine" | "panier" }
  | { place: "oeuf"; rang: number };

/** Chaque fête est un fichier à part : il n'est téléchargé que pendant sa période. */
const DECORS: Record<Fete, React.ComponentType<PropsDecor>> = {
  halloween: lazy(() => import("./Halloween")),
  noel: lazy(() => import("./Noel")),
  nouvelan: lazy(() => import("./FinAnnee")),
  paques: lazy(() => import("./Paques")),
  juillet: lazy(() => import("./Juillet")),
};

/**
 * Emplacement d'un décor de fête. Vide le reste de l'année. Le décor se pose
 * par-dessus la page : il ne déplace rien et laisse passer les clics.
 */
export function Decor(props: PropsDecor) {
  const fete = useFete();
  if (!fete) return null;
  const DecorDuJour = DECORS[fete];
  return (
    <Suspense fallback={null}>
      <DecorDuJour {...props} />
    </Suspense>
  );
}
