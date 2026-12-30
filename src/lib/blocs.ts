/** Mise en forme du texte d'un article saisi dans Strapi, avant son affichage. */
import type { BlocksContent } from "@strapi/blocks-react-renderer";
import { ancres, type Partie } from "./ancres";
import { insecablesPartout } from "./typographie";

type Bloc = BlocksContent[number];
type Paragraphe = Extract<Bloc, { type: "paragraph" }>;
type Morceau = Paragraphe["children"][number];

/** Puce tapée à la main au début d'une ligne. */
const PUCE = /^\s*[•▪▫◦‣●]\s*/;

/** Texte brut d'un bloc et de ses enfants. */
export function texteBrut(noeud: { text?: string; children?: unknown[] }): string {
  return noeud.text ?? (noeud.children ?? []).map((n) => texteBrut(n as typeof noeud)).join("");
}

/** Découpe un paragraphe à ses retours à la ligne. */
function lignes({ children }: Paragraphe): Morceau[][] {
  const toutes: Morceau[][] = [[]];
  for (const morceau of children) {
    if (morceau.type !== "text") {
      toutes.at(-1)?.push(morceau);
      continue;
    }
    morceau.text.split("\n").forEach((text, rang) => {
      if (rang > 0) toutes.push([]);
      if (text) toutes.at(-1)?.push({ ...morceau, text });
    });
  }
  return toutes;
}

function sansPuce([premier, ...suite]: Morceau[]): Morceau[] {
  return premier?.type === "text" ? [{ ...premier, text: premier.text.replace(PUCE, "") }, ...suite] : [premier, ...suite];
}

/**
 * Un texte collé dans un seul paragraphe retrouve sa forme : une ligne vide
 * sépare deux paragraphes, et des lignes qui commencent par « • » font une liste.
 */
function decoupe(paragraphe: Paragraphe): Bloc[] {
  const toutes = lignes(paragraphe);
  const brutes = toutes.map((ligne) => ligne.map(texteBrut).join(""));
  if (!brutes.some((ligne) => PUCE.test(ligne) || !ligne.trim())) return [paragraphe];

  const blocs: Bloc[] = [];
  // Vrai après une ligne vide : la ligne suivante ouvre un nouveau bloc
  let coupure = true;
  toutes.forEach((ligne, rang) => {
    const dernier = blocs.at(-1);
    if (!brutes[rang].trim()) {
      coupure = true;
      return;
    }
    if (PUCE.test(brutes[rang])) {
      const point = { type: "list-item" as const, children: sansPuce(ligne) };
      if (!coupure && dernier?.type === "list") dernier.children.push(point);
      else blocs.push({ type: "list", format: "unordered", children: [point] });
    } else if (!coupure && dernier?.type === "paragraph") {
      dernier.children.push({ type: "text", text: "\n" }, ...ligne);
    } else {
      blocs.push({ type: "paragraph", children: [...ligne] });
    }
    coupure = false;
  });
  return blocs;
}

/** Applique une fonction à tous les textes et une autre à tous les liens. Le code reste tel quel. */
function parcours<T extends object>(noeud: T, texte: (t: string) => string, lien: (url: string) => string): T {
  const { type, text, code, url, children } = noeud as {
    type?: string;
    text?: string;
    code?: boolean;
    url?: string;
    children?: object[];
  };
  if (type === "code") return noeud;
  return {
    ...noeud,
    ...(text !== undefined && !code && { text: texte(text) }),
    ...(type === "link" && url && { url: lien(url) }),
    ...(children && { children: children.map((enfant) => parcours(enfant, texte, lien)) }),
  };
}

/** Retire les caractères invisibles laissés par un copier-coller, et pose les espaces insécables. */
const propre = (texte: string) => insecablesPartout(texte.replace(/\u200b/g, ""));

type Options = {
  /** Adresse complète d'une image */
  image: (url: string) => string;
  /** Adresse d'un lien, à jour */
  lien: (url: string) => string;
};

/** Les blocs prêts à afficher, et le sommaire qui mène à leurs titres. */
export function miseEnForme(contenu: BlocksContent, { image, lien }: Options): { blocs: BlocksContent; sommaire: Partie[] } {
  const blocs = contenu
    .map((bloc) => parcours(bloc, propre, lien))
    .flatMap((bloc) => (bloc.type === "paragraph" ? decoupe(bloc) : [bloc]));
  const titres = (niveau: number) => blocs.filter((bloc) => bloc.type === "heading" && bloc.level <= niveau);
  // Un article bâti sur un seul grand titre a son plan un niveau plus bas
  const niveau = titres(2).length === 1 ? 3 : 2;
  const sommaire = ancres(titres(niveau).map((bloc) => texteBrut(bloc).trim()));

  let rang = 0;
  return {
    sommaire,
    blocs: blocs.map((bloc) => {
      if (bloc.type === "image") return { ...bloc, image: { ...bloc.image, url: image(bloc.image.url) } };
      return bloc.type === "heading" && bloc.level <= niveau ? { ...bloc, id: sommaire[rang++].id } : bloc;
    }),
  };
}
