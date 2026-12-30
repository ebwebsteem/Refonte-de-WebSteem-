/** Page /rendez-vous. */
export const pageRendezVous = {
  nom: "Rendez-vous",
  titre: "Choisissez votre créneau.",
  intro: "Pour se rencontrer et parler de votre projet avec Emmanuel. Les créneaux affichés sont des exemples.",
  calendrier: {
    creneaux: ["9 h 30", "10 h 30", "14 h", "15 h 30", "17 h"],
    /** Nombre de mois que l'on peut parcourir */
    mois: 6,
    /** Suivi de « Ou appelez le… », d'après les réglages du site */
    invite: "Choisissez un jour dans le calendrier.",
    /** La réservation n'est pas branchée : on ne laisse jamais croire que le créneau est retenu */
    fin: {
      titre: "Votre rendez-vous n’est pas réservé.",
      /** Suivi de « Appelez le… ou écrivez à… » */
      texte: "La réservation en ligne n’est pas encore ouverte.",
    },
  },
};
