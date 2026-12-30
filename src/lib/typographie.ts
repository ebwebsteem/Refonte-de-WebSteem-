/** En français, une espace insécable précède « : ; ! ? » : le signe ne passe jamais seul à la ligne. */
export function insecables(texte: string): string {
  return texte.replace(/ ([:;!?»])/g, "\u00a0$1");
}

/** Pour un texte saisi sans espaces insécables : garde aussi ensemble « mot, n° 5, 15 000 € et 75 %. */
export function insecablesPartout(texte: string): string {
  return insecables(texte)
    .replace(/(«|n°) /g, "$1\u00a0")
    .replace(/(\d) (?=\d{3}(?!\d)|[€%])/g, "$1\u00a0");
}
