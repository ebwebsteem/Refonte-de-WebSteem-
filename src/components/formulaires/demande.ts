/**
 * La demande de contact et ses règles. Les mêmes règles servent deux fois :
 * dans le navigateur, pour répondre tout de suite, puis sur le serveur, le seul
 * contrôle qui compte (voir app/(site)/contact/actions.ts).
 */
import { questionsContact } from "@/content/pages/contact";

/** Longueur maximale de chaque champ. Ses clés sont aussi les noms des champs. */
const LONGUEURS = {
  besoin: 60,
  budget: 60,
  delai: 60,
  prenom: 60,
  nom: 60,
  societe: 120,
  fonction: 120,
  email: 160,
  message: 3000,
  /** Case de confidentialité : « oui » quand elle est cochée */
  ok: 3,
};

export type Champ = keyof typeof LONGUEURS;
export type Demande = Record<Champ, string>;
export type Erreur = { champ: Champ; message: string };

export const champs = Object.keys(LONGUEURS) as Champ[];

export const demandeVide = Object.fromEntries(champs.map((champ) => [champ, ""])) as Demande;

/** Champ invisible : seuls les robots le remplissent. */
export const PIEGE = "site_web";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Première erreur d'une question à choix, ou undefined. */
export function verifieChoix(demande: Demande, rang: number): Erreur | undefined {
  const { nom, reponses } = questionsContact[rang];
  if ((reponses as readonly string[]).includes(demande[nom])) return;
  return { champ: nom, message: "Choisissez une réponse pour continuer." };
}

/** Première erreur de la dernière étape, ou undefined. */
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
