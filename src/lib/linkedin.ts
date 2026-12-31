/**
 * L'adresse d'un profil LinkedIn, ou "" si ce n'en est pas une. Le lien couvre
 * toute la carte d'une personne : il ne doit mener nulle part ailleurs.
 */
export function profilLinkedin(adresse: string | null | undefined): string {
  if (!adresse || !URL.canParse(adresse)) return "";
  const { protocol, hostname, username, href } = new URL(adresse);
  return protocol === "https:" && !username && /^([a-z]+\.)?linkedin\.com$/.test(hostname) ? href : "";
}
