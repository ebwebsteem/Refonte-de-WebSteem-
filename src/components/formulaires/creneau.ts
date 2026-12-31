/**
 * Jours et heures que l'on peut proposer, toujours à l'heure de Paris. Les mêmes
 * règles servent au calendrier, puis au serveur, le seul contrôle qui compte.
 *
 * Un jour s'écrit « 2027-01-05 » : deux jours se comparent comme deux textes.
 */
import { pageRendezVous } from "@/content/pages/rendez-vous";
import { paques } from "@/lib/fetes";

export type Creneau = { jour: string; heure: string };

const { creneaux, mois: nombreDeMois } = pageRendezVous.calendrier;

const aParis = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Paris" });
export const aujourdhui = () => aParis.format(new Date());

const enTexte = (date: Date) => date.toISOString().slice(0, 10);

/** Tous les jours du mois affiché : 0 pour le mois en cours, 1 pour le suivant… */
export function joursDuMois(cejour: string, decalage: number): string[] {
  const [annee, mois] = cejour.split("-").map(Number);
  const nombre = new Date(Date.UTC(annee, mois + decalage, 0)).getUTCDate();
  return Array.from({ length: nombre }, (_, i) => enTexte(new Date(Date.UTC(annee, mois - 1 + decalage, i + 1))));
}

/** 0 pour lundi, 6 pour dimanche. */
export const rangDansLaSemaine = (jour: string) => (new Date(jour).getUTCDay() + 6) % 7;

/** Les jours fériés de France métropolitaine : huit dates fixes (« mois-jour »)… */
const FERIES_FIXES = ["01-01", "05-01", "05-08", "07-14", "08-15", "11-01", "11-11", "12-25"];
/** … et trois qui suivent Pâques, en nombre de jours : lundi de Pâques, Ascension, lundi de Pentecôte. */
const FERIES_APRES_PAQUES = [1, 39, 50];

function estFerie(jour: string) {
  const annee = Number(jour.slice(0, 4));
  const dimanche = paques(annee);
  return (
    FERIES_FIXES.includes(jour.slice(5)) ||
    FERIES_APRES_PAQUES.some(
      (jours) => jour === enTexte(new Date(Date.UTC(annee, dimanche.getMonth(), dimanche.getDate() + jours))),
    )
  );
}

/** Du lundi au vendredi, sauf les jours fériés, à partir de demain. */
export const estOuvre = (jour: string, cejour: string) =>
  jour > cejour && rangDansLaSemaine(jour) < 5 && !estFerie(jour);

/** Le premier mois à montrer : 0, ou 1 quand il ne reste aucun jour libre dans le mois en cours. */
export const premierMois = (cejour: string) => (joursDuMois(cejour, 0).some((jour) => estOuvre(jour, cejour)) ? 0 : 1);

/** Ce jour et cette heure figurent bien dans le calendrier d'aujourd'hui. */
export function estProposable({ jour, heure }: Creneau): boolean {
  const cejour = aujourdhui();
  const affiche = Array.from({ length: nombreDeMois }, (_, i) => joursDuMois(cejour, i)).some((jours) =>
    jours.includes(jour),
  );
  return affiche && estOuvre(jour, cejour) && creneaux.includes(heure);
}

const enLettres = (jour: string, format: Intl.DateTimeFormatOptions) => {
  const texte = new Date(jour).toLocaleDateString("fr-FR", { ...format, timeZone: "UTC" });
  return texte[0].toUpperCase() + texte.slice(1);
};

/** « Mardi 5 janvier » */
export const nomDuJour = (jour: string) => enLettres(jour, { weekday: "long", day: "numeric", month: "long" });

/** « Janvier 2027 » */
export const nomDuMois = (jour: string) => enLettres(jour, { month: "long", year: "numeric" });

/** « Mardi 5 janvier à 10 h 30 ». L'heure ne se coupe pas en fin de ligne. */
export const nomDuCreneau = ({ jour, heure }: Creneau) =>
  `${nomDuJour(jour)} à\u00a0${heure.replaceAll(" ", "\u00a0")}`;
