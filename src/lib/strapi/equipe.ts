/** Les personnes de l'agence, ses partenaires et la page /equipe. */
import "server-only";
import * as local from "@/content/equipe";
import { pageEquipe } from "@/content/pages/equipe";
import { profilLinkedin } from "@/lib/linkedin";
import { visuelLocal } from "@/lib/visuels";
import type { Equipe, Membre, PageEquipe } from "@/types/contenus";
import type { MembreStrapi, PageEquipeStrapi } from "@/types/strapi";
import { complets, rangees, SEO, seo, seoLocal, VISUEL, visuel } from "./champs";
import { lisFiches, lisUnique } from "./lecture";
import { sansMentions } from "./mentions";

/** La personne présentée en grand sur /equipe, et qui répond sur /contact. */
const GERANT = "Emmanuel Bertrand";

export async function lisEquipe(): Promise<Equipe> {
  const fiches = await lisFiches<MembreStrapi>("team-members", {
    fields: ["nom", "poste", "groupe", "ordre", "linkedin"],
    populate: { photo: VISUEL },
  });
  const groupe = (nom: MembreStrapi["groupe"]) =>
    rangees(complets(fiches ?? [], "nom").filter((fiche) => fiche.groupe === nom)).map(depuisStrapi);

  const agence = fiches ? groupe("equipe") : locaux(local.equipe);
  return {
    agence,
    partenaires: fiches ? groupe("partenaire") : locaux(local.partenaires),
    gerant: agence.find(({ nom }) => nom === GERANT) ?? null,
  };
}

function depuisStrapi({ documentId, nom, poste, photo, linkedin }: MembreStrapi): Membre {
  return { id: documentId, nom, role: poste ?? "", photo: visuel(photo), linkedin: profilLinkedin(linkedin) };
}

function locaux(gens: local.Membre[]): Membre[] {
  return complets(sansMentions(gens), "nom").map((membre) => ({
    ...membre,
    photo: visuelLocal(membre.photo, membre.nom),
    linkedin: profilLinkedin(membre.linkedin),
  }));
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
    const { nom, titre, intro, gerant, equipe, partenaires } = sansMentions(pageEquipe);
    return {
      nom,
      titre,
      intro,
      gerant: { texte: gerant.texte, note: gerant.note, bouton: gerant.lien.texte, video: gerant.film },
      titreEquipe: equipe.titre,
      titrePartenaires: partenaires.titre,
      seo: seoLocal("/equipe"),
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
