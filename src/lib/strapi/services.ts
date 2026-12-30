/** Services de l'agence et page /services. */
import "server-only";
import { offres as offresLocales } from "@/content/offres";
import { pageOffre } from "@/content/pages/offre";
import { pageService } from "@/content/pages/service";
import { pageServices } from "@/content/pages/services";
import { reglagesSeo } from "@/content/seo";
import { services as servicesLocaux, type Service as ServiceLocal } from "@/content/services";
import { visuelLocal } from "@/lib/visuels";
import type { PageServices, Service } from "@/types/contenus";
import type { PageServicesStrapi, ServiceStrapi } from "@/types/strapi";
import { points, rangees, SEO, seo, VISUEL, visuel } from "./champs";
import { lisFiches, lisUnique } from "./lecture";

/** Tous les services en ligne, dans l'ordre choisi. */
export async function lisServices(): Promise<Service[]> {
  const fiches = await lisFiches<ServiceStrapi>("services", {
    populate: {
      points: true,
      equipe: { fields: ["documentId"] },
      projets: { fields: ["slug"] },
      image: VISUEL,
      seo: SEO,
    },
  });
  return fiches ? rangees(fiches).map(depuisStrapi) : servicesLocaux.map(depuisLocal);
}

function depuisStrapi(fiche: ServiceStrapi): Service {
  return {
    id: fiche.slug,
    nom: fiche.nom,
    nomCourt: fiche.nomCourt || fiche.nom,
    resume: fiche.descriptionCourte ?? "",
    titre: fiche.titre,
    intro: fiche.intro ?? "",
    points: points(fiche.points),
    equipe: fiche.equipe.map(({ documentId }) => documentId),
    projets: fiche.projets.map(({ slug }) => slug),
    image: visuel(fiche.image),
    seo: seo(fiche.seo),
  };
}

function depuisLocal(service: ServiceLocal): Service {
  return { ...service, image: visuelLocal(service.image), seo: reglagesSeo[`/services/${service.id}`] ?? {} };
}

/** La page /services, ou null si elle n'est pas publiée. */
export async function lisPageServices(): Promise<PageServices | null> {
  const [fiche, services] = await Promise.all([
    lisUnique<PageServicesStrapi>("page-services", {
      populate: {
        familles: { populate: { image: VISUEL, services: { fields: ["slug"] } } },
        titresService: true,
        titresOffre: true,
        seo: SEO,
      },
    }),
    lisServices(),
  ]);
  if (fiche === null) return null;
  const parId = (ids: string[]) => ids.flatMap((id) => services.find((service) => service.id === id) ?? []);
  if (!fiche) return pageLocale(parId);

  const nom = fiche.nom || pageServices.nom;
  return {
    nom,
    titre: fiche.titre || nom,
    intro: fiche.intro ?? "",
    familles: fiche.familles.map(({ titre, texte, image, services }) => ({
      titre,
      texte: texte ?? "",
      image: visuel(image),
      services: parId(services.map(({ slug }) => slug)),
    })),
    offres: fiche.titreOffres ?? "",
    titresService: {
      points: fiche.titresService?.titrePoints ?? "",
      equipe: fiche.titresService?.titreEquipe ?? "",
      projets: fiche.titresService?.titreProjets ?? "",
      fin: fiche.titresService?.titreFin ?? "",
    },
    titresOffre: { points: fiche.titresOffre?.titrePoints ?? "", fin: fiche.titresOffre?.titreFin ?? "" },
    seo: seo(fiche.seo),
  };
}

function pageLocale(parId: (ids: string[]) => Service[]): PageServices {
  const { nom, titre, intro, familles, offres } = pageServices;
  // Les titres communs sont les mêmes pour tous les services et toutes les offres
  const service = pageService(servicesLocaux[0]);
  const offre = pageOffre(offresLocales[0]);
  return {
    nom,
    titre,
    intro,
    familles: familles.map(({ titre, texte, image, services }) => ({
      titre,
      texte,
      image: visuelLocal(image),
      services: parId(services.map(({ href }) => href.replace("/services/", ""))),
    })),
    offres: offres.titre,
    titresService: {
      points: service.points.titre,
      equipe: service.equipe.titre,
      projets: service.projets.titre,
      fin: service.fin.titre,
    },
    titresOffre: { points: offre.points.titre, fin: offre.fin.titre },
    seo: reglagesSeo["/services"] ?? {},
  };
}
