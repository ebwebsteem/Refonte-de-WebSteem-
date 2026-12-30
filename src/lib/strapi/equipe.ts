/** Les personnes de l'agence, ses partenaires et la page /equipe. */
import "server-only";
import * as local from "@/content/equipe";
import { pageEquipe } from "@/content/pages/equipe";
import { reglagesSeo } from "@/content/seo";
import { visuelLocal } from "@/lib/visuels";
import type { Equipe, Membre, PageEquipe } from "@/types/contenus";
import type { MembreStrapi, PageEquipeStrapi } from "@/types/strapi";
import { rangees, SEO, seo, VISUEL, visuel } from "./champs";
import { lisFiches, lisUnique } from "./lecture";

/** La personne présentée en grand sur /equipe, et qui répond sur /contact. */
const GERANT = "Emmanuel Bertrand";

export async function lisEquipe(): Promise<Equipe> {
  const fiches = await lisFiches<MembreStrapi>("team-members", {
    fields: ["nom", "poste", "groupe", "ordre"],
    populate: { photo: VISUEL },
  });
  const groupe = (nom: MembreStrapi["groupe"]) =>
    rangees((fiches ?? []).filter((fiche) => fiche.groupe === nom)).map(depuisStrapi);

  const agence = fiches ? groupe("equipe") : local.equipe.map(depuisLocal);
  return {
    agence,
    partenaires: fiches ? groupe("partenaire") : local.partenaires.map(depuisLocal),
    gerant: agence.find(({ nom }) => nom === GERANT) ?? null,
  };
}

function depuisStrapi({ documentId, nom, poste, photo }: MembreStrapi): Membre {
  return { id: documentId, nom, role: poste ?? "", photo: visuel(photo) };
}

function depuisLocal({ id, nom, role, photo }: local.Membre): Membre {
  return { id, nom, role, photo: visuelLocal(photo, nom) };
}

/** Retrouve des personnes par leur identifiant, dans l'ordre demandé. */
export function membres({ agence, partenaires }: Equipe, ids: string[]): Membre[] {
  const tous = [...agence, ...partenaires];
  return ids.flatMap((id) => tous.find((membre) => membre.id === id) ?? []);
}

/** Les textes de la page /equipe, ou null si elle n'est pas publiée. */
export async function lisPageEquipe(): Promise<PageEquipe | null> {
  const fiche = await lisUnique<PageEquipeStrapi>("page-equipe", { populate: { seo: SEO } });
  if (fiche === null) return null;
  if (!fiche) {
    const { nom, titre, intro, gerant, equipe, partenaires } = pageEquipe;
    return {
      nom,
      titre,
      intro,
      gerant: { texte: gerant.texte, note: gerant.note, bouton: gerant.lien.texte, video: gerant.film },
      titreEquipe: equipe.titre,
      titrePartenaires: partenaires.titre,
      seo: reglagesSeo["/equipe"] ?? {},
    };
  }
  const nom = fiche.nom || pageEquipe.nom;
  return {
    nom,
    titre: fiche.titre || nom,
    intro: fiche.intro ?? "",
    gerant: {
      texte: fiche.gerantTexte ?? "",
      note: fiche.gerantNote ?? "",
      bouton: fiche.gerantBouton ?? "",
      video: fiche.gerantVideo ?? "",
    },
    titreEquipe: fiche.titreEquipe ?? "",
    titrePartenaires: fiche.titrePartenaires ?? "",
    seo: seo(fiche.seo),
  };
}
