/**
 * Anciennes adresses. Les redirections s'ajoutent dans Strapi et marchent sans
 * reconstruire le site ; celles de next.config.ts seraient figées au build.
 *
 * Ce fichier ne s'exécute que pour les adresses qui n'ont pas de page : les
 * autres n'attendent rien. Une page dépubliée passe, elle, par introuvable().
 */
import { type NextRequest, NextResponse } from "next/server";
import { nouvelleAdresse } from "@/lib/redirections";
import { lisRedirectionsProxy } from "@/lib/strapi/redirections";

export async function proxy({ nextUrl }: NextRequest) {
  const nouvelle = nouvelleAdresse(nextUrl.pathname, await lisRedirectionsProxy());
  if (!nouvelle) return NextResponse.next();

  const cible = new URL(nouvelle, nextUrl);
  // Les paramètres suivent, par exemple ceux d'une campagne
  nextUrl.searchParams.forEach((valeur, nom) => cible.searchParams.append(nom, valeur));
  return NextResponse.redirect(cible, 308);
}

/** Les adresses des dossiers de src/app et de public/, à compléter quand on en ajoute un. Next exige un texte fixe. */
export const config = {
  matcher:
    "/((?!_next/|images/|brand/|uploads/|(?:favicon\\.ico|icon\\.svg|apple-icon\\.png|robots\\.txt|sitemap\\.xml|equipe|references|engagements-rse|faq|contact|rendez-vous|espace-client|plan-du-site|mentions-legales|cgv|politique-de-confidentialite)$|(?:portfolio|services|offres|blog)(?:/[^/]+)?$|blog/(?:page/[^/]+|categorie/[^/]+(?:/page/[^/]+)?)$).+)",
};
