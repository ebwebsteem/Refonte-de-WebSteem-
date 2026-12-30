import { membres } from "../equipe";
import { site } from "../site";

/** Les trois questions à choix du formulaire, dans l'ordre des étapes. */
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
    /** L'envoi par e-mail n'est pas branché : on ne laisse jamais croire que la demande est partie */
    fin: {
      titre: "Votre demande n’est pas partie.",
      texte: `L’envoi en ligne n’est pas encore ouvert. Appelez le ${site.telephone.texte} ou écrivez à ${site.email}.`,
    },
  },
};
