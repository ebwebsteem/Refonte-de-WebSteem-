/**
 * Au plus 5 envois par heure et par visiteur. Le compteur reste en mémoire :
 * aucune adresse n'est écrite, et tout s'oublie quand le site redémarre.
 */
import "server-only";
import { headers } from "next/headers";

const PERMIS = 5;
const UNE_HEURE = 60 * 60 * 1000;

/** Partagée par toutes les pages : chacune peut avoir sa propre copie de ce fichier. */
const memoire = globalThis as { envoisDesVisiteurs?: Map<string, number[]> };
const envois: Map<string, number[]> = (memoire.envoisDesVisiteurs ??= new Map());

/**
 * Prend une place, et rend de quoi la libérer si l'envoi échoue : une panne ne
 * doit pas empêcher de réessayer. Rend undefined s'il n'y a plus de place.
 */
export async function prendsPlace(quoi: string): Promise<(() => void) | undefined> {
  // La dernière adresse est ajoutée par notre serveur. Les autres viennent du visiteur, qui peut mentir.
  const adresse = (await headers()).get("x-forwarded-for")?.split(",").at(-1)?.trim();
  // Sans adresse, tous les visiteurs se partageraient les 5 places : mieux vaut ne pas compter
  if (!adresse) return () => {};

  const limite = Date.now() - UNE_HEURE;
  for (const [cle, dates] of envois) {
    const recentes = dates.filter((date) => date > limite);
    if (recentes.length > 0) envois.set(cle, recentes);
    else envois.delete(cle);
  }

  const cle = `${quoi} ${adresse}`;
  const dates = envois.get(cle) ?? [];
  if (dates.length >= PERMIS) return undefined;

  const maintenant = Date.now();
  envois.set(cle, [...dates, maintenant]);
  return () => {
    const restantes = envois.get(cle) ?? [];
    const rang = restantes.indexOf(maintenant);
    if (rang >= 0) envois.set(cle, restantes.toSpliced(rang, 1));
  };
}
