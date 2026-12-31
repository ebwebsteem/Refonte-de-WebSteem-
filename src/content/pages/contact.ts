import { membres } from "../equipe";

/**
 * Les trois questions à choix du formulaire, dans l'ordre des étapes. Strapi
 * n'accepte que ces réponses : une réponse changée ici se change aussi dans
 * back-end/src/api/demande/content-types/demande/schema.json.
 */
export const questionsContact = [
  {
    nom: "besoin",
    question: "De quoi avez-vous besoin ?",
    reponses: [
      "Un nouveau site",
      "Une refonte",
      "De la maintenance",
      "Plus de visibilité (SEO, publicité)",
      "Une application mobile",
      "Je ne sais pas encore",
    ],
  },
  {
    nom: "budget",
    question: "Avez-vous un budget en tête ?",
    reponses: ["Oui, déjà fixé", "Une idée approximative", "Pas encore", "J’ai besoin d’un conseil"],
  },
  {
    nom: "delai",
    question: "Pour quand ?",
    reponses: ["Dès que possible", "Dans les 3 mois", "Dans l’année", "Rien ne presse"],
  },
] as const;

/** Page /contact. */
export const pageContact = {
  nom: "Contact",
  titre: "Que peut-on faire pour vous ?",
  description: "Emmanuel se fera un plaisir de vous répondre.",
  coordonnees: {
    personne: membres(["emmanuel"])[0],
    titre: "Emmanuel se fera un plaisir de vous répondre.",
    bureaux: ["Grenoble (Isère)", "Saint-Cyr-sur-Mer (Var)", "Partout en France, en visio"],
    lien: { texte: "Choisir un créneau de rendez-vous", href: "/rendez-vous" },
  },
  formulaire: {
    questions: questionsContact,
    adresse: "Où peut-on vous répondre ?",
  },
};
