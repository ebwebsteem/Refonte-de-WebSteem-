/** En français, une espace insécable précède « : ; ! ? » : le signe ne passe jamais seul à la ligne. */
export function insecables(texte: string): string {
  return texte.replace(/ ([:;!?»])/g, "\u00a0$1");
}
