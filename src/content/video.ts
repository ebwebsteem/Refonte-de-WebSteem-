/**
 * Vidéo de présentation d'Emmanuel [À FOURNIR].
 * Remplir UN des deux champs : l'identifiant YouTube (ce qui suit « v= » dans
 * l'adresse) ou le chemin d'un fichier de public/. Rien n'est chargé avant le clic.
 */
export const video = {
  youtube: "",
  fichier: "",
  titre: "Emmanuel vous parle de WebSteem",
  /** Vignette de l'accueil */
  vignette: { image: "/images/e-emmanuel.webp", action: "Voir la vidéo" },
  /** Affiché à la place de la vidéo tant qu'elle n'est pas fournie */
  attente: {
    image: "/images/e-emmanuel.webp",
    titre: "La vidéo d’Emmanuel s’affichera ici.",
    manque: "[À FOURNIR : le lien ou le fichier de la vidéo]",
  },
};
