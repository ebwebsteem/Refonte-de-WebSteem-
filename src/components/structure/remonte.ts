import { mouvementReduit } from "../animations/defilement";

/** Remonte en haut de la page, en douceur ou d'un coup selon le réglage du visiteur. */
export function remonte() {
  scrollTo({ top: 0, behavior: mouvementReduit().matches ? "auto" : "smooth" });
}

/** Place le focus sur le titre de la page, sans la faire défiler : la lecture reprend au début. */
export function vaAuTitre() {
  // Next garde les dernières pages visitées, cachées : on prend le titre affiché
  const titre = [...document.querySelectorAll<HTMLElement>("main h1")].find((h1) => h1.offsetParent !== null);
  if (!titre) return;
  titre.tabIndex = -1;
  titre.focus({ preventScroll: true });
  // En bas de l'accueil, le titre est masqué et refuse le focus : le contenu le prend à sa place
  if (document.activeElement !== titre) titre.closest("main")?.focus({ preventScroll: true });
}
