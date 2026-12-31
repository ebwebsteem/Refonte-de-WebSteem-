import type { Visuel } from "@/types/contenus";

/** Une image de public/, pour les contenus de src/content. */
export function visuelLocal(src: string, alt = ""): Visuel {
  return { src, alt };
}

/**
 * Texte alternatif d'une image. Vide quand il répète le texte écrit à côté :
 * un lecteur d'écran le dirait deux fois.
 */
export function texteAlternatif({ alt }: Visuel, voisin?: string): string {
  return alt === voisin ? "" : alt;
}
