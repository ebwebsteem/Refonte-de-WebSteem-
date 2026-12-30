"use client";

import { usePathname } from "next/navigation";
import { transitionCadre } from "./transition";

type Props = { className: string; children: React.ReactNode };

/** Balise du pied de page, pour le passage animé entre les pages. Son contenu reste rendu par le serveur. */
export function CadrePied({ className, children }: Props) {
  return (
    <footer className={className} style={transitionCadre("pied", usePathname())}>
      {children}
    </footer>
  );
}
