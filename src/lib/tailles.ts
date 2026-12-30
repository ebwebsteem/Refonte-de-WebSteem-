/**
 * Attribut « sizes » d'une photo, pour que le navigateur choisisse un fichier assez grand.
 * @param largeur Largeur d'affichage en pixels sur un écran de 1440. Au-delà, la photo grandit avec l'écran.
 * @param petits Largeurs sur les écrans plus petits, par exemple « (max-width: 800px) 45vw ».
 */
export function tailles(largeur: number, petits?: string): string {
  const grands = `(max-width: 1440px) ${largeur}px, ${Math.ceil(largeur / 14.4)}vw`;
  return petits ? `${petits}, ${grands}` : grands;
}
