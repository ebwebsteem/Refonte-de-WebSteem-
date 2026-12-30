/** Les personnes de l'agence et ses partenaires. */
import "server-only";
import * as local from "@/content/equipe";
import { visuelLocal } from "@/lib/visuels";
import type { Equipe, Membre } from "@/types/contenus";
import type { MembreStrapi } from "@/types/strapi";
import { rangees, VISUEL, visuel } from "./champs";
import { lisFiches } from "./lecture";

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
