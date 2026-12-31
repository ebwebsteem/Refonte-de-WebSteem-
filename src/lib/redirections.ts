/** Recherche d'une ancienne adresse dans la liste des redirections. */

/** [ancienne, nouvelle] */
export type Redirection = [string, string];

/** À la fin d'une adresse : tout ce qui suit. */
const SUITE = "/:suite*";

/** Majuscules, accents codés, « / » de la fin et paramètres ne comptent pas. */
function simplifie(adresse: string): string {
  const chemin = adresse.split(/[?#]/)[0].replace(/\/+$/, "");
  try {
    return decodeURI(chemin).toLowerCase();
  } catch {
    return chemin.toLowerCase();
  }
}

/** L'adresse exacte passe avant « /:suite* », et la plus longue d'abord. */
function suivante(adresse: string, redirections: Redirection[]): string | undefined {
  const demandee = simplifie(adresse);
  const exacte = redirections.find(([ancienne]) => simplifie(ancienne) === demandee);
  if (exacte) return exacte[1];

  const [trouvee] = redirections
    .filter(([ancienne]) => ancienne.endsWith(SUITE))
    .map(([ancienne, nouvelle]): Redirection => [simplifie(ancienne.slice(0, -SUITE.length)), nouvelle])
    .filter(([debut]) => demandee === debut || demandee.startsWith(`${debut}/`))
    .sort(([a], [b]) => b.length - a.length);
  if (!trouvee) return undefined;
  const [debut, nouvelle] = trouvee;
  return nouvelle.replace(SUITE, encodeURI(demandee.slice(debut.length))) || "/";
}

/** Nouvelle adresse d'une ancienne, ou undefined s'il n'y en a pas ou si les redirections tournent en rond. */
export function nouvelleAdresse(adresse: string, redirections: Redirection[]): string | undefined {
  const premiere = suivante(adresse, redirections);
  const vues = new Set([simplifie(adresse)]);
  for (let etape = premiere; etape; etape = suivante(etape, redirections)) {
    if (vues.has(simplifie(etape))) return undefined;
    vues.add(simplifie(etape));
  }
  return premiere;
}
