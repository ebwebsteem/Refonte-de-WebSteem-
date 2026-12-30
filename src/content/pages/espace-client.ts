/** Page /espace-client : un aperçu, sans connexion. Les données sont des exemples. */
export const pageEspaceClient = {
  nom: "Espace client",
  titre: "Bonjour, voici votre site.",
  intro:
    "Aperçu de l’espace client. La connexion sera ajoutée au développement, et les données affichées sont des exemples.",
  etat: {
    titre: "État du site",
    faits: [
      { nom: "Disponibilité", valeur: "En ligne" },
      { nom: "Dernière sauvegarde", valeur: "Cette nuit, 3 h 10" },
      { nom: "Contrat", valeur: "Maintenance, renouvelé chaque année" },
    ],
    lien: { texte: "Voir l’abonnement", href: "/paiement" },
  },
  demandes: {
    titre: "Vos demandes",
    liste: [
      { texte: "Changer les horaires d’ouverture", etat: "Fait" },
      { texte: "Ajouter une page « Recrutement »", etat: "En cours" },
    ],
  },
};
