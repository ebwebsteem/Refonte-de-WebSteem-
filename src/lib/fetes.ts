/** Fêtes qui ont un décor, et leurs dates. Tout se calcule à partir de la date du visiteur. */
export type Fete = "halloween" | "noel" | "nouvelan" | "paques" | "juillet";

/** Dimanche de Pâques (calcul du calendrier grégorien). */
export function paques(annee: number): Date {
  const g = annee % 19;
  const c = Math.floor(annee / 100);
  const h = (c - Math.floor(c / 4) - Math.floor((8 * c + 13) / 25) + 19 * g + 15) % 30;
  const i = h - Math.floor(h / 28) * (1 - Math.floor(29 / (h + 1)) * Math.floor((21 - g) / 11));
  const j = (annee + Math.floor(annee / 4) + i + 2 - c + Math.floor(c / 4)) % 7;
  const l = i - j;
  const mois = 3 + Math.floor((l + 40) / 44);
  return new Date(annee, mois - 1, l + 28 - 31 * Math.floor(mois / 4));
}

/** Fin des vacances de printemps, quand elle est connue. Sinon, le décor reste 14 jours après Pâques. */
const FIN_PAQUES: Record<number, [mois: number, jour: number]> = {
  2027: [4, 25],
  2028: [5, 8],
};

/** Premier et dernier jour de chaque décor, inclus. */
const PERIODES: Record<Fete, (annee: number) => [Date, Date]> = {
  halloween: (a) => [new Date(a, 9, 1), new Date(a, 9, 31)],
  noel: (a) => [new Date(a, 10, 1), new Date(a, 11, 26)],
  nouvelan: (a) => [new Date(a, 0, 1), new Date(a, 0, 31)],
  paques: (a) => {
    const dimanche = paques(a);
    const autour = (jours: number) => new Date(a, dimanche.getMonth(), dimanche.getDate() + jours);
    const fin = FIN_PAQUES[a];
    return [autour(-1), fin ? new Date(a, fin[0] - 1, fin[1]) : autour(14)];
  },
  juillet: (a) => [new Date(a, 6, 14), new Date(a, 6, 14)],
};

export const FETES = Object.keys(PERIODES) as Fete[];

/** Fête en cours à cette date, ou null : le site reste alors sans décor. */
export function feteDuJour(date: Date): Fete | null {
  const jour = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const enCours = FETES.find((fete) => {
    const [debut, fin] = PERIODES[fete](jour.getFullYear());
    return jour >= debut && jour <= fin;
  });
  return enCours ?? null;
}

/** Année qui commence : de juillet à décembre, c'est la suivante. */
export const anneeQuiCommence = (date: Date) => date.getFullYear() + (date.getMonth() > 5 ? 1 : 0);
