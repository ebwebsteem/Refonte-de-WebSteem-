/** Les pages du site et ses fiches : /plan-du-site et /sitemap.xml partent de la même liste. */
import "server-only";
import { pagePlan } from "@/content/pages/plan";
import type { LienTexte, ReglageSeo } from "@/types/contenus";
import { lisAccueil } from "./strapi/accueil";
import { lisArticles, lisCategories } from "./strapi/articles";
import { lisPageEngagements } from "./strapi/engagements";
import { lisPageEquipe } from "./strapi/equipe";
import { lisPagesLegales } from "./strapi/legales";
import { lisOffres } from "./strapi/offres";
import { lisLiensOuverts } from "./strapi/ouverture";
import { lisPages } from "./strapi/pages";
import { lisProjets } from "./strapi/projets";
import { lisPageServices, lisServices } from "./strapi/services";

/** Une page, et sa date quand elle en a une vraie. */
interface PageDuPlan {
  adresse: string;
  date?: string;
}

const visibles = <T extends { seo: ReglageSeo }>(fiches: T[]) => fiches.filter(({ seo }) => !seo.masquer);

/** Adresses des pages cachées de Google, projets, services, offres et articles mis à part. */
async function pagesMasquees(): Promise<Set<string>> {
  const [accueil, pages, legales, services, equipe, engagements] = await Promise.all([
    lisAccueil(),
    lisPages(),
    lisPagesLegales(),
    lisPageServices(),
    lisPageEquipe(),
    lisPageEngagements(),
  ]);
  const toutes = [
    { adresse: "/", seo: accueil.seo },
    ...pages,
    ...legales,
    { adresse: "/services", seo: services?.seo },
    { adresse: "/equipe", seo: equipe?.seo },
    { adresse: "/engagements-rse", seo: engagements?.seo },
  ];
  return new Set(toutes.filter(({ seo }) => seo?.masquer).map(({ adresse }) => adresse));
}

/** Colonnes de la page /plan-du-site. */
export async function colonnesDuPlan(): Promise<{ titre: string; liens: LienTexte[] }[]> {
  const [masquees, ouvert, services, projets, offres] = await Promise.all([
    pagesMasquees(),
    lisLiensOuverts(),
    lisServices(),
    lisProjets(),
    lisOffres(),
  ]);
  const { site, titres } = pagePlan;
  return [
    { titre: titres.site, liens: site.filter((lien) => ouvert(lien) && !masquees.has(lien.href)) },
    {
      titre: titres.services,
      liens: visibles(services).map(({ id, nom }) => ({ texte: nom, href: `/services/${id}` })),
    },
    {
      titre: titres.projets,
      liens: visibles(projets).map(({ id, nom }) => ({ texte: nom, href: `/portfolio/${id}` })),
    },
    { titre: titres.offres, liens: visibles(offres).map(({ id, nom }) => ({ texte: nom, href: `/offres/${id}` })) },
  ].filter(({ liens }) => liens.length > 0);
}

/** Toutes les adresses ouvertes aux moteurs de recherche : le plan du site, puis le blog. */
export async function adressesDuSite(): Promise<PageDuPlan[]> {
  const [colonnes, masquees, ouvert, legales, articles, categories] = await Promise.all([
    colonnesDuPlan(),
    pagesMasquees(),
    lisLiensOuverts(),
    lisPagesLegales(),
    lisArticles(),
    lisCategories(),
  ]);
  const plan = { texte: pagePlan.nom, href: "/plan-du-site" };
  return [
    ...colonnes
      .flatMap(({ liens }) => liens)
      .map(({ href }) => ({ adresse: href, date: legales.find(({ adresse }) => adresse === href)?.misAJour })),
    ...(ouvert(plan) && !masquees.has(plan.href) ? [{ adresse: plan.href }] : []),
    ...articles
      .filter(({ masquer }) => !masquer)
      .map(({ slug, publieLe }) => ({ adresse: `/blog/${slug}`, date: publieLe ?? undefined })),
    ...categories.map(({ slug }) => ({ adresse: `/blog/categorie/${slug}` })),
  ];
}
