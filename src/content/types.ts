/** Un titre et sa précision : lignes de service, d'offre, d'engagement. */
export interface Point {
  titre: string;
  texte: string;
}

export interface LienTexte {
  texte: string;
  href: string;
}

/** Une page légale (src/content/legales). */
export interface PageLegale {
  nom: string;
  adresse: string;
  /** AAAA-MM-JJ */
  misAJour: string;
  /**
   * Le texte entier. « ## » ouvre une partie, « - » une ligne de liste,
   * [texte](adresse) fait un lien, [À CONFIRMER] est surligné et une ligne
   * marquée [À FOURNIR] ne s'affiche pas.
   */
  texte: string;
}
