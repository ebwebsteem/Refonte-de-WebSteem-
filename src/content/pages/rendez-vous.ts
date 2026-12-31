import { site } from "../site";

/** Page /rendez-vous. */
export const pageRendezVous = {
  nom: "Rendez-vous",
  titre: "Choisissez votre créneau.",
  intro: "Pour se rencontrer et parler de votre projet avec Emmanuel. Les créneaux affichés sont des exemples.",
  calendrier: {
    creneaux: ["9 h 30", "10 h 30", "14 h", "15 h 30", "17 h"],
    /** Nombre de mois que l'on peut parcourir */
    mois: 6,
    invite: {
      titre: "Choisissez un jour dans le calendrier.",
      texte: `Ou appelez le ${site.telephone.texte}.`,
    },
    /** La réservation n'est pas branchée : on ne laisse jamais croire que le créneau est retenu */
    fin: {
      titre: "Votre rendez-vous n’est pas réservé.",
      texte: `La réservation en ligne n’est pas encore ouverte. Appelez le ${site.telephone.texte} ou écrivez à ${site.email} pour demander ce créneau :`,
    },
  },
};
