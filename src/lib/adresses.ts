/**
 * Fins d'adresse à construire à l'avance, pour generateStaticParams. Next en
 * demande au moins une : sans contenu, celle-ci répond « introuvable ».
 */
export function adressesConnues(fins: string[]): { slug: string }[] {
  return (fins.length > 0 ? fins : ["aucune"]).map((slug) => ({ slug }));
}
