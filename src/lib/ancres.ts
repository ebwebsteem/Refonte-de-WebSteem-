/** Une partie d'un long texte : son titre et l'ancre qui y mène depuis le sommaire. */
export interface Partie {
  id: string;
  titre: string;
}

/** « Ce qu'a changé le règlement » → « ce-qu-a-change-le-reglement ». */
function ancre(titre: string): string {
  return titre
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Donne une ancre à chaque titre. Deux titres identiques reçoivent un numéro. */
export function ancres(titres: string[]): Partie[] {
  const vues = new Map<string, number>();
  return titres.map((titre) => {
    const base = ancre(titre) || "partie";
    const rang = (vues.get(base) ?? 0) + 1;
    vues.set(base, rang);
    return { id: rang === 1 ? base : `${base}-${rang}`, titre };
  });
}
