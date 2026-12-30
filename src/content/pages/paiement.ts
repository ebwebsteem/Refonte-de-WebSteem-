import { offres } from "../offres";
import { site } from "../site";

const rapports = offres.find((o) => o.id === "suivi-seo")!;

/** Page /paiement. */
export const pagePaiement = {
  nom: "Abonnement",
  titre: "Votre abonnement, en ligne.",
  intro:
    "Le paiement se fera sur la page sécurisée d’un prestataire certifié. Aucune donnée bancaire ne passe par ce site.",
  formulaire: {
    question: "Quelle formule ?",
    formules: [
      { nom: rapports.nom, tarif: rapports.prix! },
      { nom: "Maintenance du site", tarif: "[Tarif À FOURNIR]" },
    ],
    /** Le paiement n'est pas branché : on ne laisse jamais croire qu'il a commencé */
    fin: {
      titre: "Votre abonnement n’est pas pris.",
      texte: `Le paiement en ligne n’est pas encore ouvert. Appelez le ${site.telephone.texte} ou écrivez à ${site.email}.`,
    },
  },
  explication: {
    titre: "Comment ça se passe",
    texte:
      "Vous choisissez votre formule, puis vous payez chez le prestataire. La facture arrive par e-mail et dans votre espace client.",
    lien: { texte: "Espace client", href: "/espace-client" },
  },
};
