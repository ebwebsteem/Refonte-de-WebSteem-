import { equipe, membres, partenaires } from "../equipe";
import { rendezVous } from "../navigation";

/** Page /equipe. */
export const pageEquipe = {
  nom: "Équipe",
  titre: "Vous saurez toujours à qui parler.",
  intro: "Quatre personnes à l’agence, et seize partenaires que nous connaissons bien.",
  gerant: {
    personne: membres(["emmanuel"])[0],
    texte:
      "Cofondateur de l’agence en 2020, il a 26 ans d’expérience comme consultant, concepteur-rédacteur et chef de projet web. Il pilote chaque projet, seul ou avec les partenaires qu’il réunit et coordonne.",
    note: "Il a supervisé des projets pour Schneider Electric, SFR, Isère Tourisme, Oz-en-Oisans, Photonis ou Savoisienne Habitat.",
    film: "Voir Emmanuel en vidéo",
    lien: { texte: "Prendre rendez-vous avec Emmanuel", href: rendezVous.href },
  },
  equipe: { titre: "L’équipe WebSteem", gens: equipe.filter((m) => m.id !== "emmanuel") },
  partenaires: { titre: "Nos partenaires", gens: partenaires },
};
