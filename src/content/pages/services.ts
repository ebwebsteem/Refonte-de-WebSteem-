import { offres } from "../offres";
import { services } from "../services";
import type { Point } from "../types";

/** Lignes d'une grande liste de services, dans l'ordre demandé. */
export function lignesServices(ids: string[] = services.map((s) => s.id)) {
  return ids
    .flatMap((id) => services.find((s) => s.id === id) ?? [])
    .map((s) => ({ nom: s.nomCourt, precision: s.resume, href: `/services/${s.id}` }));
}

const versOffre = ({ id, nom, intro }: (typeof offres)[number]): Point & { href: string } => ({
  titre: nom,
  texte: intro,
  href: `/offres/${id}`,
});

/** Page /services. */
export const pageServices = {
  nom: "Services",
  titre: "Créer, faire connaître, faire durer.",
  intro: "Huit métiers réunis autour de votre projet. Vous prenez ce qu’il vous faut, quand il le faut.",
  familles: [
    {
      titre: "Créer",
      texte: "Votre site ou votre application, de l’idée à la mise en ligne.",
      services: lignesServices(["sites", "applications"]),
      image: "/images/c-site.webp",
    },
    {
      titre: "Faire connaître",
      texte: "Pour que vos clients vous trouvent et reviennent.",
      services: lignesServices(["seo", "publicite", "reseaux-sociaux", "e-mailing"]),
      image: "/images/p-siladen.webp",
    },
    {
      titre: "Faire durer",
      texte: "La mission ne s’arrête pas à la livraison.",
      services: lignesServices(["hebergement", "formation"]),
      image: "/images/b-eco.webp",
    },
  ],
  offres: {
    titre: "Des offres prêtes à démarrer.",
    action: "Voir l’offre",
    /** Les deux premières sont mises en avant */
    enAvant: offres.slice(0, 2).map(versOffre),
    autres: offres.slice(2).map(versOffre),
  },
};
