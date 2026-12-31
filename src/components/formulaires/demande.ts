/**
 * Une demande, de contact ou de rendez-vous, et ses règles. Les mêmes règles
 * servent dans le navigateur, pour répondre tout de suite, puis sur le serveur
 * (voir app/(site)/contact/actions.ts). Strapi revérifie tout à son tour : une
 * longueur ou une réponse changée ici se change aussi dans back-end/src/api/demande.
 */
import { questionsContact } from "@/content/pages/contact";
import type { Creneau } from "./creneau";

/** Longueur maximale de chaque champ. Ses clés sont aussi les noms des champs, ici et dans Strapi. */
const LONGUEURS = {
  besoin: 60,
  budget: 60,
  delai: 60,
  prenom: 60,
  nom: 60,
  entreprise: 120,
  fonction: 120,
  email: 160,
  telephone: 30,
  message: 3000,
  /** Case de confidentialité : « oui » quand elle est cochée */
  ok: 3,
};

export type Champ = keyof typeof LONGUEURS;
export type Demande = Record<Champ, string>;
export type Erreur = { champ: Champ; message: string };

/** Ce que le navigateur envoie au serveur. */
export type Envoi = {
  origine: "Contact" | "Rendez-vous";
  demande: Demande;
  /** Avec un rendez-vous seulement */
  creneau?: Creneau;
  /** Tirée au hasard. La même demande envoyée deux fois garde sa clé, et n'est enregistrée qu'une fois. */
  cle: string;
  /** Champ invisible : seuls les robots le remplissent */
  piege: string;
};

/**
 * Pourquoi ce n'est pas parti :
 * - panne : Strapi n'a pas confirmé l'enregistrement
 * - limite : trop d'envois en une heure
 * - creneau : ce jour ou cette heure ne se propose plus
 * - perimee : la demande ne peut plus recevoir de créneau
 */
export type Echec = "panne" | "limite" | "creneau" | "perimee";

export type Reponse = { partie: true } | { erreur: Erreur } | { echec: Echec };

export const champs = Object.keys(LONGUEURS) as Champ[];

export const demandeVide = Object.fromEntries(champs.map((champ) => [champ, ""])) as Demande;

/** Même règle que dans Strapi : une adresse acceptée ici ne doit pas être refusée là-bas. */
const EMAIL =
  /^[\w!#$%&'*+/=?^`{|}~-]+(\.[\w!#$%&'*+/=?^`{|}~-]+)*@([a-z\d]([a-z\d-]*[a-z\d])?\.)+[a-z]([a-z\d-]*[a-z])?$/i;

/** Première erreur d'une question à choix, ou undefined. */
export function verifieChoix(demande: Demande, rang: number): Erreur | undefined {
  const { nom, reponses } = questionsContact[rang];
  if ((reponses as readonly string[]).includes(demande[nom])) return;
  return { champ: nom, message: "Choisissez une réponse pour continuer." };
}

/** Première erreur des coordonnées, ou undefined. */
export function verifieAdresse(demande: Demande): Erreur | undefined {
  if (!demande.prenom.trim()) return { champ: "prenom", message: "Indiquez votre prénom." };
  if (!demande.nom.trim()) return { champ: "nom", message: "Indiquez votre nom." };
  if (!EMAIL.test(demande.email.trim())) {
    return { champ: "email", message: "Indiquez votre e-mail, par exemple nom@entreprise.fr." };
  }
  if (demande.ok !== "oui") {
    return { champ: "ok", message: "Cochez la case de confidentialité pour envoyer." };
  }
  const tropLong = champs.find((champ) => demande[champ].length > LONGUEURS[champ]);
  if (tropLong) {
    return { champ: tropLong, message: `Ce texte est trop long (${LONGUEURS[tropLong]} caractères maximum).` };
  }
}
