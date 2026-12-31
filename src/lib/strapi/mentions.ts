/**
 * Les pense-bêtes entre crochets. On peut en laisser dans Strapi comme dans
 * src/content : cette règle les retire de tout ce que le site lit, avant les pages.
 *
 * - « [À FOURNIR] » : un champ qui porte la mention est traité comme un champ
 *   vide. Dans un texte de plusieurs lignes, toute la ligne concernée disparaît.
 * - « [À CONFIRMER] » et « [À COMPLÉTER] » : seuls les crochets et leur contenu
 *   disparaissent. Une ligne où il ne reste rien disparaît aussi.
 *
 * Une précision peut suivre, même sur plusieurs lignes : « [À FOURNIR : le nom du
 * photographe] ». Les accents et les majuscules sont facultatifs.
 */
import { texteBrut } from "@/lib/blocs";

/** La ligne entière, avec son retour. */
const A_FOURNIR = /^.*\[\s*(?:À|A\u0300?)\s+FOURNIR(?:[^[\]]*\])?.*$(?:\r?\n)?/gimu;

/** Un lien [texte](adresse) n'est pas une mention, même s'il commence par les mêmes mots. */
const PAS_UN_LIEN = String.raw`(?![^[\]]+\]\((?:https?:|mailto:|tel:|[/#])[^)\s]*\))`;
const DEBUT = String.raw`\[${PAS_UN_LIEN}\s*(?:À|A\u0300?)\s+(?:CONFIRMER|COMPL(?:É|E\u0301?)TER)(?!\p{L})`;
/** Jusqu'au crochet fermant, sans passer une ligne vide. Sans crochet fermant : jusqu'au bout de la ligne. */
const SUITE = String.raw`(?:(?:[^[\]\n]|\n(?!\s*\n)|\[[^[\]]*\])*\]|.*$)`;
/** Une ou plusieurs mentions de suite, avec les espaces autour. */
const A_RELIRE = new RegExp(String.raw`([^\S\n]*)(?:${DEBUT}${SUITE}([^\S\n]*))+`, "gimu");

/** Ce qui peut rester d'une ligne vidée : une puce, les # d'un titre, un point. */
const LIGNE_VIDE = /^\s*(?:[-•]|#{1,6})?\s*[.,;:]?\s*$/;

/** Un passage à retirer d'un texte : du premier caractère au dernier, non compris. */
type Passage = [debut: number, fin: number];

function passages(texte: string): Passage[] {
  const lignes = [...texte.matchAll(A_FOURNIR)].map(({ index, 0: ligne }): Passage => [index, index + ligne.length]);
  const mentions = [...texte.matchAll(A_RELIRE)].map(({ index, 0: tout, 1: avant, 2: apres }): Passage => {
    let [debut, fin] = [index, index + tout.length];
    const debutLigne = texte.lastIndexOf("\n", debut - 1) + 1;
    const finLigne = (texte + "\n").indexOf("\n", fin);
    const reste = texte.slice(debutLigne, debut) + texte.slice(fin, finLigne);
    if (LIGNE_VIDE.test(reste)) return [debutLigne, finLigne + 1];
    // Un seul espace reste entre les deux morceaux de phrase, et aucun au bord d'une ligne ou devant un point
    if (debut > debutLigne && /^[^\s.,)\]…]/.test(texte.slice(fin))) {
      if (apres) fin -= 1;
      else if (avant) debut += 1;
    }
    return [debut, fin];
  });
  return [...lignes, ...mentions];
}

/** Le texte sans ces passages. `depuis` : sa place, quand il n'est qu'un morceau du texte entier. */
function sansPassages(texte: string, retires: Passage[], depuis = 0): string {
  const garde = (_: string, i: number) => !retires.some(([debut, fin]) => depuis + i >= debut && depuis + i < fin);
  return texte.split("").filter(garde).join("");
}

/** Retire les mentions d'un contenu entier : fiche, liste, texte… */
export function sansMentions<T>(contenu: T): T {
  return nettoie(contenu) as T;
}

function nettoie(valeur: unknown): unknown {
  if (typeof valeur === "string") return sansMentionsDeTexte(valeur);
  if (Array.isArray(valeur)) {
    if (valeur.length > 0 && valeur.every(estBloc)) return sansBlocs(valeur);
    // Dans une liste de textes, celui qui devient vide s'en va
    return valeur.map(nettoie).filter((element, rang) => element !== "" || valeur[rang] === "");
  }
  if (typeof valeur !== "object" || valeur === null) return valeur;
  return Object.fromEntries(Object.entries(valeur).map(([cle, champ]) => [cle, nettoie(champ)]));
}

function sansMentionsDeTexte(texte: string): string {
  const retires = passages(texte);
  return retires.length > 0 ? sansPassages(texte, retires).replace(/\n{3,}/g, "\n\n").trim() : texte;
}

/* Texte d'un article : Strapi le range en blocs, et une mention peut y être en plusieurs morceaux */

type Bloc = { type: string; text?: string; level?: number; children?: Bloc[]; image?: unknown };

function estBloc(valeur: unknown): valeur is Bloc {
  return typeof valeur === "object" && valeur !== null && "type" in valeur && "children" in valeur;
}

/** Un bloc vidé disparaît, et avec lui le titre qui n'annonçait que lui. */
function sansBlocs(blocs: Bloc[]): Bloc[] {
  const restes = blocs.map(sansMentionsDeBloc);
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

/** Le bloc sans ses mentions, ou null s'il n'en reste rien. */
function sansMentionsDeBloc(bloc: Bloc): Bloc | null {
  if (bloc.type === "image") return { ...bloc, image: nettoie(bloc.image) };
  if (bloc.type === "list") {
    const children = (bloc.children ?? []).map(sansMentionsDeBloc).filter((point) => point !== null);
    return children.length > 0 ? { ...bloc, children } : null;
  }

  const retires = passages(texteBrut(bloc));
  if (retires.length === 0) return bloc;
  let position = 0;
  const coupe = (morceau: Bloc): Bloc => {
    if (morceau.text === undefined) return { ...morceau, children: (morceau.children ?? []).map(coupe) };
    const text = sansPassages(morceau.text, retires, position);
    position += morceau.text.length;
    return { ...morceau, text };
  };
  const reste = coupe(bloc);
  if (estVide(reste)) return null;
  // Un lien sans texte ne se verrait plus
  return { ...reste, children: reste.children?.filter((morceau) => morceau.type !== "link" || texteBrut(morceau)) };
}
