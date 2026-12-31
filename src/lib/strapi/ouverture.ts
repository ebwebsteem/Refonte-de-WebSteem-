/** Pages fermées : une page dépubliée dans Strapi répond 404, et plus aucun lien du site n'y mène. */
import "server-only";
import type { LienTexte } from "@/types/contenus";
import { lisPageEngagements } from "./engagements";
import { lisPageEquipe } from "./equipe";
import { lisPagesLegales } from "./legales";
import { lisPages } from "./pages";
import { lisPageServices } from "./services";

/** Les adresses du site qui dépendent d'une fiche de Strapi, projets, services, offres et articles mis à part. */
const DEPENDENT_DE_STRAPI = [
  "/services",
  "/portfolio",
  "/equipe",
  "/references",
  "/blog",
  "/engagements-rse",
  "/faq",
  "/contact",
  "/rendez-vous",
  "/plan-du-site",
  "/mentions-legales",
  "/cgv",
  "/politique-de-confidentialite",
];

/**
 * Rend un filtre : il laisse passer un lien, ou rend null si son texte est vide
 * ou si sa page est fermée.
 */
export async function lisLiensOuverts(): Promise<(lien: LienTexte | null) => LienTexte | null> {
  const [pages, legales, services, equipe, engagements] = await Promise.all([
    lisPages(),
    lisPagesLegales(),
    lisPageServices(),
    lisPageEquipe(),
    lisPageEngagements(),
  ]);
  const ouvertes = new Set([...pages, ...legales].map(({ adresse }) => adresse));
  if (services) ouvertes.add("/services");
  if (equipe) ouvertes.add("/equipe");
  if (engagements) ouvertes.add("/engagements-rse");
  const fermees = new Set(DEPENDENT_DE_STRAPI.filter((adresse) => !ouvertes.has(adresse)));
  return (lien) => (lien?.texte && !fermees.has(lien.href) ? lien : null);
}
