/** Textes et logos du pied de page. */
import "server-only";
import { groupesPartenaires } from "@/content/partenaires";
import { pied } from "@/content/pied";
import type { Pied } from "@/types/contenus";
import type { PiedStrapi } from "@/types/strapi";
import { complets, VISUEL, visuel } from "./champs";
import { lisUnique } from "./lecture";
import { sansMentions } from "./mentions";

/** Hauteur d'un logo quand Emmanuel n'en choisit pas : celle de la plupart des autres. */
const HAUTEUR = 50;

export async function lisPied(): Promise<Pied> {
  const fiche = await lisUnique<PiedStrapi>("pied-de-page", {
    populate: { partenaires: { populate: { logos: { populate: { image: VISUEL } } } } },
  });
  return fiche === undefined ? local : depuisStrapi(fiche ?? {});
}

function depuisStrapi(fiche: Partial<PiedStrapi>): Pied {
  return {
    presentation: fiche.presentation ?? "",
    question: fiche.question ?? "",
    contact: fiche.texteContact ?? "",
    coordonnees: { titre: fiche.coordonneesTitre ?? "", bureaux: fiche.coordonneesTexte ?? "" },
    reseaux: fiche.reseauxTitre ?? "",
    partenaires: (fiche.partenaires ?? []).map(({ titre, logos, noteTitre, noteTexte }) => ({
      titre,
      logos: complets(logos, "nom").flatMap(({ nom, adresse, image, hauteur }) => {
        const logo = visuel(image);
        return logo ? { nom, href: adresse ?? "", image: logo, affichage: hauteur ?? HAUTEUR } : [];
      }),
      note: noteTitre || noteTexte ? { titre: noteTitre ?? "", texte: noteTexte ?? "" } : null,
    })),
  };
}

const local: Pied = sansMentions({
  presentation: pied.presentation,
  question: pied.question,
  contact: pied.contact.texte,
  coordonnees: pied.coordonnees,
  reseaux: pied.reseaux,
  partenaires: groupesPartenaires.map(({ titre, logos, note }) => ({
    titre,
    logos: complets(logos, "nom").map(({ nom, href, image, largeur, hauteur, affichage }) => ({
      nom,
      href,
      image: { src: image, alt: nom, largeur, hauteur },
      affichage,
    })),
    note: note ?? null,
  })),
});
