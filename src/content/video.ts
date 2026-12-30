/**
 * Vidéo de présentation d'Emmanuel : l'identifiant YouTube (ce qui suit « v= »
 * dans l'adresse) ou, à sa place, le chemin d'un fichier de public/. Rien n'est
 * chargé avant le clic.
 */
export const video = {
  youtube: "DbzH0vHz8ec",
  fichier: "",
  titre: "Emmanuel vous parle de WebSteem",
  /** AAAA-MM-JJ, sur YouTube. Tant qu'elle manque, Google ne montre pas la vidéo dans ses résultats */
  miseEnLigne: "",
  minutes: 3,
  /** Vignette de l'accueil */
  vignette: { image: "/images/e-emmanuel.webp", action: "Voir la vidéo sur YouTube, 3 min" },
  /** Affiché à la place de la vidéo si les deux champs sont vides */
  attente: {
    image: "/images/e-emmanuel.webp",
    titre: "La vidéo d’Emmanuel s’affichera ici.",
    manque: "[À FOURNIR : le lien ou le fichier de la vidéo]",
  },
};
