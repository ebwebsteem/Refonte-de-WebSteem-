/** Textes des décors de fêtes. */
export const fetes = {
  voeux: "Toute l’équipe vous souhaite une belle année.",
  chasse: {
    oeuf: "Un œuf caché",
    compte: (trouves: number, total: number) => `${trouves} œuf${trouves > 1 ? "s" : ""} sur ${total}`,
    reste: (nombre: number) => `Il en reste ${nombre} sur cette page.`,
    bravo: "Bravo, vous les avez tous trouvés !",
    recompense: "[À FOURNIR : la récompense]",
  },
};
