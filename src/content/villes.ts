/** Les pages locales : /agence-web/[id]. */
export interface Ville {
  id: string;
  nom: string;
  intro: string;
  /** Texte entre crochets : contenu encore à fournir */
  texte: string;
  /** Identifiants de src/content/projets.ts */
  projets: string[];
}

export const villes: Ville[] = [
  {
    id: "grenoble",
    nom: "Grenoble",
    intro: "Nous avons un bureau à Grenoble, et une bonne partie de nos clients aussi.",
    texte: "Club alpin, média culturel, photographe, skateshop : voici quelques projets menés près de chez vous.",
    projets: ["caf", "vraac", "ez"],
  },
  {
    id: "toulon",
    nom: "Toulon",
    intro: "Notre bureau de Saint-Cyr-sur-Mer est dans le Var, comme vous.",
    texte: "[À FOURNIR : projets et clients du Var]",
    projets: [],
  },
  {
    id: "marseille",
    nom: "Marseille",
    intro: "Nous faisons partie de la Cité des Entrepreneurs d’Euroméditerranée.",
    texte: "[À FOURNIR : projets et clients marseillais]",
    projets: [],
  },
  {
    id: "aix-en-provence",
    nom: "Aix-en-Provence",
    intro: "Depuis notre bureau du Var, à Saint-Cyr-sur-Mer.",
    texte: "[À FOURNIR : projets et clients aixois]",
    projets: [],
  },
];
