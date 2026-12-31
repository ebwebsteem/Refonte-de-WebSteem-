"use client";

import Link from "next/link";
import type { LienTexte } from "@/content/types";
import { BoutonLien } from "../ui/Bouton";
import { remonte, vaAuTitre } from "./remonte";

type Props = LienTexte & {
  /** En forme de bouton orange */
  bouton?: boolean;
};

/** Lien du pied de page. Vers la page en cours, il ramène en haut au lieu de la recharger. */
export function LienPied({ texte, href, bouton }: Props) {
  const Balise = bouton ? BoutonLien : Link;

  const auClic = (e: { preventDefault: () => void }) => {
    if (href !== location.pathname) return;
    e.preventDefault();
    remonte();
    vaAuTitre();
  };

  return (
    <Balise href={href} onNavigate={auClic}>
      {texte}
    </Balise>
  );
}
