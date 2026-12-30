"use client";

import { usePathname } from "next/navigation";
import { transitionCadre } from "./transition";

type Props = { className: string; classeAccueil: string; children: React.ReactNode };

/** Balise du pied de page : version courte sur l'accueil. Son contenu reste rendu par le serveur. */
export function CadrePied({ className, classeAccueil, children }: Props) {
  const chemin = usePathname();
  return (
    <footer
      className={chemin === "/" ? `${className} ${classeAccueil}` : className}
      style={transitionCadre("pied", chemin)}
    >
      {children}
    </footer>
  );
}
