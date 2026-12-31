import { rendezVous } from "../navigation";

/** Pages /blog et /blog/categorie/[slug]. */
export const pageBlog = {
  nom: "Blog",
  titre: "Le blog, pour décider en connaissance de cause.",
  intro: "SEO, comptabilité, technique, études de cas : ce que nous expliquons aussi à nos clients.",
};

/** Textes communs à tous les articles. */
export const pageArticle = {
  sommaire: "Dans cet article",
  retour: { texte: "Tous les articles", href: "/blog" },
  /** Mentions affichées tant que le texte n'est pas repris */
  suite: "[Suite de l’article, reprise du site actuel]",
  texte: "[Texte de l’article, reprise du site actuel]",
  bouton: { texte: "Prendre rendez-vous avec Emmanuel", href: rendezVous.href },
};
