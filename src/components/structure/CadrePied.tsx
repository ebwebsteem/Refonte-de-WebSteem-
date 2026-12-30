"use client";

import { usePathname } from "next/navigation";

type Props = { className: string; classeAccueil: string; children: React.ReactNode };

/** Balise du pied de page : version courte sur l'accueil. Son contenu reste rendu par le serveur. */
export function CadrePied({ className, classeAccueil, children }: Props) {
  const accueil = usePathname() === "/";
  return <footer className={accueil ? `${className} ${classeAccueil}` : className}>{children}</footer>;
}
