"use server";

/**
 * Réception des demandes de contact et de rendez-vous.
 *
 * Une Server Action est un point d'entrée public : n'importe qui peut l'appeler
 * avec n'importe quelles données. Tout est donc revérifié ici, même ce que le
 * navigateur a déjà contrôlé.
 */
import { estProposable, type Creneau } from "@/components/formulaires/creneau";
import {
  champs,
  demandeVide,
  verifieAdresse,
  verifieChoix,
  type Demande,
  type Envoi,
  type Reponse,
} from "@/components/formulaires/demande";
import { questionsContact } from "@/content/pages/contact";
import { prendsPlace } from "@/lib/limite";
import { envoieAStrapi } from "@/lib/strapi/demandes";

/** Un texte sans espaces autour. Tout ce qui n'est pas un texte compte comme vide. */
const texte = (valeur: unknown) => (typeof valeur === "string" ? valeur.trim() : "");

const lisCreneau = (recu?: Partial<Creneau>): Creneau => ({ jour: texte(recu?.jour), heure: texte(recu?.heure) });

function lisDemande(recue?: Partial<Demande>): Demande {
  const demande = { ...demandeVide };
  for (const champ of champs) demande[champ] = texte(recue?.[champ]);
  return demande;
}

/** Envoie à Strapi, si ce visiteur n'a pas déjà trop envoyé. */
async function envoie(...[chemin, corps]: Parameters<typeof envoieAStrapi>): Promise<Reponse> {
  const libere = await prendsPlace(chemin);
  if (!libere) return { echec: "limite" };

  const resultat = await envoieAStrapi(chemin, corps);
  if (resultat === "partie") return { partie: true };
  libere();
  return { echec: resultat };
}

/** Enregistre une demande de contact, ou un rendez-vous avec son créneau. */
export async function envoieDemande(envoi: Envoi): Promise<Reponse> {
  // Piège rempli : c'est un robot. Rien n'est enregistré, et rien ne prétend le contraire.
  if (envoi.piege) return { echec: "panne" };

  const { ok, ...demande } = lisDemande(envoi.demande);
  const erreurAdresse = verifieAdresse({ ...demande, ok });

  if (envoi.origine === "Rendez-vous") {
    const creneau = lisCreneau(envoi.creneau);
    if (!estProposable(creneau)) return { echec: "creneau" };
    if (erreurAdresse) return { erreur: erreurAdresse };
    return envoie("/api/demandes", { origine: "Rendez-vous", cle: texte(envoi.cle), ...demande, ...creneau });
  }

  for (const rang of questionsContact.keys()) {
    const erreur = verifieChoix({ ...demande, ok }, rang);
    if (erreur) return { erreur };
  }
  if (erreurAdresse) return { erreur: erreurAdresse };
  return envoie("/api/demandes", { origine: "Contact", cle: texte(envoi.cle), ...demande });
}

/** Ajoute un créneau à la demande de contact qui vient de partir. */
export async function ajouteCreneau({ cle, creneau: recu }: { cle: string; creneau: Creneau }): Promise<Reponse> {
  const creneau = lisCreneau(recu);
  if (!estProposable(creneau)) return { echec: "creneau" };
  return envoie("/api/demandes/creneau", { cle: texte(cle), ...creneau });
}
