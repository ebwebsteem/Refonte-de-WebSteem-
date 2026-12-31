/**
 * Abonnements au défilement et à la taille de la page.
 *
 * Tous les composants partagent un seul écouteur et une seule image d'animation :
 * la page n'est jamais bloquée, et chaque effet ne dépend que de la position de
 * défilement, donc il se rejoue à l'envers en remontant.
 */
const abonnes = new Set<() => void>();
let prevu = 0;

function previens() {
  prevu = 0;
  abonnes.forEach((f) => f());
}

function auDefilement() {
  prevu ||= requestAnimationFrame(previens);
}

/** Appelle f à chaque défilement. Renvoie la fonction de désabonnement. */
export function suisDefilement(f: () => void): () => void {
  if (abonnes.size === 0) addEventListener("scroll", auDefilement, { passive: true });
  abonnes.add(f);
  return () => {
    abonnes.delete(f);
    if (abonnes.size > 0) return;
    removeEventListener("scroll", auDefilement);
    cancelAnimationFrame(prevu);
    prevu = 0;
  };
}

/** Appelle f tout de suite, puis quand la page change de taille ou que la police arrive. */
export function suisTaille(f: () => void): () => void {
  let actif = true;
  const observateur = new ResizeObserver(f);
  observateur.observe(document.documentElement);
  document.fonts?.ready.then(() => actif && f());
  return () => {
    actif = false;
    observateur.disconnect();
  };
}

/** Réglage « réduire les animations » du visiteur. */
export const mouvementReduit = () => matchMedia("(prefers-reduced-motion: reduce)");

/** Agrandissement des grands écrans : 1 jusqu'à 1440 px de large (voir globals.css). */
export const echelle = () => parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;

/** Position de défilement, sans les valeurs négatives du rebond de Safari. */
export const position = () => Math.max(0, scrollY);
