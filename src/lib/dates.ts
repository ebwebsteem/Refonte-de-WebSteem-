const enFrancais = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "UTC" });

/** « 2026-12-30 » → « 30 décembre 2026 ». */
export function dateEnFrancais(date: string): string {
  return enFrancais.format(new Date(date));
}
