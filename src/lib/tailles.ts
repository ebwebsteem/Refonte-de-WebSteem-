/**
 * Attribut « sizes » d'une photo, pour que le navigateur choisisse un fichier assez grand.
 * @param largeur Largeur d'affichage en pixels sur un écran de 1440. Au-delà, la photo grandit avec l'écran.
 * @param petits Largeurs sur les écrans plus petits, par exemple « (max-width: 800px) 45vw ».
 */
export function tailles(largeur: number, petits?: string): string {
  // Avec calc(), Next ne tient pas compte de cette valeur pour choisir les plus petits fichiers proposés aux téléphones
  const grands = `(max-width: 1440px) ${largeur}px, calc(${Math.ceil(largeur / 14.4)}vw)`;
  return petits ? `${petits}, ${grands}` : grands;
}
