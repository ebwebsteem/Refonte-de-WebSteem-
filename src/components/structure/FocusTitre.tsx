"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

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
    // Next garde les dernières pages visitées, cachées : on prend le titre affiché
    const titre = [...document.querySelectorAll<HTMLElement>("main h1")].find((h1) => h1.offsetParent !== null);
    if (!titre) return;
    titre.tabIndex = -1;
    titre.focus({ preventScroll: true });
  }, [chemin]);

  return null;
}
