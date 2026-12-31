"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { vaAuTitre } from "./remonte";

/**
 * Après un changement de page, place le focus sur le titre : la lecture au
 * clavier ou à voix haute reprend au début de la nouvelle page.
 */
export function FocusTitre() {
  const chemin = usePathname();
  const avant = useRef(chemin);

  useEffect(() => {
    if (avant.current === chemin) return;
    avant.current = chemin;
    vaAuTitre();
  }, [chemin]);

  return null;
}
