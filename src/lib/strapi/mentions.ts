/**
 * Les pense-bêtes « [À FOURNIR] ». On peut en laisser dans Strapi comme dans
 * src/content : cette règle les retire de tout ce que le site lit, avant les pages.
 *
 * - Un champ qui porte la mention est traité comme un champ vide.
 * - Dans un texte de plusieurs lignes, seule la ligne concernée disparaît.
 */
import { texteBrut } from "@/lib/blocs";

/**
 * La ligne entière, avec son retour. Une précision peut suivre, même sur
 * plusieurs lignes : « [À FOURNIR : le nom du photographe] ». L'accent est
 * facultatif, un À majuscule n'étant pas sur tous les claviers.
 */
const LIGNE = /^.*\[\s*(?:À|A\u0300?)\s+FOURNIR(?:[^[\]]*\])?.*$(?:\r?\n)?/gimu;

/** Retire les mentions d'un contenu entier : fiche, liste, texte… */
export function sansMentions<T>(contenu: T): T {
  return nettoie(contenu) as T;
}

function nettoie(valeur: unknown): unknown {
  if (typeof valeur === "string") return sansLignes(valeur);
  if (Array.isArray(valeur)) {
    if (valeur.length > 0 && valeur.every(estBloc)) return sansBlocs(valeur);
    // Dans une liste de textes, celui qui devient vide s'en va
    return valeur.map(nettoie).filter((element, rang) => element !== "" || valeur[rang] === "");
  }
  if (typeof valeur !== "object" || valeur === null) return valeur;
  return Object.fromEntries(Object.entries(valeur).map(([cle, champ]) => [cle, nettoie(champ)]));
}

function sansLignes(texte: string): string {
  const reste = texte.replace(LIGNE, "");
  return reste === texte ? texte : reste.replace(/\n{3,}/g, "\n\n").trim();
}

/* Texte d'un article : Strapi le range en blocs, et une ligne peut y être en plusieurs morceaux */

type Bloc = { type: string; text?: string; level?: number; children?: Bloc[]; image?: unknown };

function estBloc(valeur: unknown): valeur is Bloc {
  return typeof valeur === "object" && valeur !== null && "type" in valeur && "children" in valeur;
}

/** Un bloc vidé disparaît, et avec lui le titre qui n'annonçait que lui. */
function sansBlocs(blocs: Bloc[]): Bloc[] {
  const restes = blocs.map(sansLignesDeBloc);
  for (let rang = blocs.length - 1; rang >= 0; rang--) {
    if (restes[rang]?.type !== "heading") continue;
    const niveau = blocs[rang].level ?? 1;
    const suivant = blocs.findIndex((b, i) => i > rang && b.type === "heading" && (b.level ?? 1) <= niveau);
    const fin = suivant < 0 ? blocs.length : suivant;
    const partie = restes.slice(rang + 1, fin);
    if (partie.includes(null) && partie.every((bloc) => !bloc || estVide(bloc))) restes.fill(null, rang, fin);
  }
  return restes.filter((bloc) => bloc !== null);
}

const estVide = (bloc: Bloc) => bloc.type !== "image" && !texteBrut(bloc).trim();

/** Le bloc sans ses lignes à fournir, ou null s'il n'en reste rien. */
function sansLignesDeBloc(bloc: Bloc): Bloc | null {
  if (bloc.type === "image") return { ...bloc, image: nettoie(bloc.image) };
  if (bloc.type === "list") {
    const children = (bloc.children ?? []).map(sansLignesDeBloc).filter((point) => point !== null);
    return children.length > 0 ? { ...bloc, children } : null;
  }

  const lignes = [...texteBrut(bloc).matchAll(LIGNE)].map(({ index, 0: ligne }) => [index, index + ligne.length]);
  if (lignes.length === 0) return bloc;
  let position = 0;
  const coupe = (morceau: Bloc): Bloc => {
    if (morceau.text === undefined) return { ...morceau, children: (morceau.children ?? []).map(coupe) };
    const debut = position;
    position += morceau.text.length;
    const garde = (_: string, i: number) => !lignes.some(([de, a]) => debut + i >= de && debut + i < a);
    return { ...morceau, text: morceau.text.split("").filter(garde).join("") };
  };
  const reste = coupe(bloc);
  if (estVide(reste)) return null;
  // Un lien sans texte ne se verrait plus
  return { ...reste, children: reste.children?.filter((morceau) => morceau.type !== "link" || texteBrut(morceau)) };
}
