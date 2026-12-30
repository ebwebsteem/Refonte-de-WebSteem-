"use server";

/**
 * Réception du formulaire de contact.
 *
 * Une Server Action est un point d'entrée public : n'importe qui peut l'appeler
 * avec n'importe quelles données. Tout est donc revérifié ici, même ce que le
 * navigateur a déjà contrôlé.
 */
import { champs, demandeVide, PIEGE, verifieAdresse, verifieChoix, type Erreur } from "@/components/formulaires/demande";
import { questionsContact } from "@/content/pages/contact";

export async function recoitDemande(donnees: FormData): Promise<{ erreur?: Erreur }> {
  // Piège rempli : c'est un robot. Il reçoit la même réponse que tout le monde, rien n'est traité.
  if (donnees.get(PIEGE)) return {};

  const demande = { ...demandeVide };
  for (const champ of champs) {
    const valeur = donnees.get(champ);
    if (typeof valeur === "string") demande[champ] = valeur.trim();
  }

  for (const rang of questionsContact.keys()) {
    const erreur = verifieChoix(demande, rang);
    if (erreur) return { erreur };
  }
  const erreur = verifieAdresse(demande);
  if (erreur) return { erreur };

  // TODO : envoyer la demande à l'agence, avec les identifiants en variables
  // d'environnement. Le texte de fin (src/content/pages/contact.ts) pourra alors
  // confirmer l'envoi. Rien n'est gardé ni écrit dans les journaux : ce sont des
  // données personnelles.
  return {};
}
