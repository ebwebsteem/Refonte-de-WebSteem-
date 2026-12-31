import { echelle, mouvementReduit } from "../animations/defilement";

/** Place le focus sur le titre de la nouvelle étape, et remonte jusqu'à elle si son début est hors de l'écran. */
export function ameneAuTitre(etape: HTMLElement | null) {
  if (!etape) return;
  etape.querySelector<HTMLElement>("[tabindex='-1']:is(h2, legend)")?.focus({ preventScroll: true });
  const { top } = etape.getBoundingClientRect();
  // Sous le menu, qui reste en haut de l'écran
  const marge = 110 * echelle();
  if (top < 0) scrollBy({ top: top - marge, behavior: mouvementReduit().matches ? "auto" : "smooth" });
}
