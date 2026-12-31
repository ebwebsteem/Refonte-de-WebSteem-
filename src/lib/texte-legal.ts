/** Un bout de phrase : du texte ou un lien. */
export type Morceau = string | { texte: string; href: string };

export type Bloc = { paragraphe: Morceau[] } | { liste: Morceau[][] };

export interface PartieLegale {
  titre: string;
  blocs: Bloc[];
}

/** [texte](adresse) */
const LIEN = /\[([^\]]+)\]\(([^)]+)\)/g;

function morceaux(ligne: string): Morceau[] {
  const liste: Morceau[] = [];
  let fin = 0;
  for (const trouve of ligne.matchAll(LIEN)) {
    const [tout, texte, href] = trouve;
    if (trouve.index > fin) liste.push(ligne.slice(fin, trouve.index));
    liste.push({ texte, href });
    fin = trouve.index + tout.length;
  }
  if (fin < ligne.length) liste.push(ligne.slice(fin));
  return liste;
}

/** Découpe le texte d'une page légale en parties. Un titre sans texte est passé. L'écriture attendue est décrite dans src/content/types.ts. */
export function partiesLegales(texte: string): PartieLegale[] {
  return texte
    .split(/^## /m)
    .slice(1)
    .map((partie) => {
      const [titre, ...blocs] = partie.trim().split(/\n{2,}/);
      return {
        titre,
        blocs: blocs.map((bloc) =>
          bloc.startsWith("- ")
            ? { liste: bloc.split("\n").map((ligne) => morceaux(ligne.slice(2))) }
            : { paragraphe: morceaux(bloc) },
        ),
      };
    })
    .filter(({ titre, blocs }) => titre && blocs.length > 0);
}
