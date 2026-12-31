import { questions } from "../faq";
import { site } from "../site";

/** Page /faq. */
export const pageFaq = {
  nom: "Questions fréquentes",
  titre: "Les questions qu’on nous pose.",
  aide: {
    texte: `Vous ne trouvez pas la vôtre ? Appelez le ${site.telephone.texte}.`,
    lien: { texte: "Nous écrire", href: "/contact" },
  },
  questions,
};
