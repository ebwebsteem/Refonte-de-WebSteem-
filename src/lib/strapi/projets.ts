/** Projets de l'agence et prestations. */
import "server-only";
import { pageProjet } from "@/content/pages/projet";
import { projets as projetsLocaux, type Projet as ProjetLocal } from "@/content/projets";
import { reglagesSeo } from "@/content/seo";
import { visuelLocal } from "@/lib/visuels";
import type { Fait, Projet, ResumeProjet, Visuel } from "@/types/contenus";
import type { ProjetStrapi } from "@/types/strapi";
import { lien, lignes, rangees, SEO, seo, VISUEL, visuel, visuels } from "./champs";
import { lisFiches } from "./lecture";

/** Tous les projets en ligne, dans l'ordre choisi. */
export async function lisProjets(): Promise<Projet[]> {
  const fiches = await lisFiches<ProjetStrapi>("projets", {
    populate: {
      image: VISUEL,
      prestations: { fields: ["nom", "ordre"] },
      faits: true,
      site: true,
      captures: VISUEL,
      seo: SEO,
    },
  });
  return fiches ? rangees(fiches).map(depuisStrapi) : projetsLocaux.map(depuisLocal);
}

/** Retrouve des projets par leur identifiant, dans l'ordre demandé. Un projet dépublié est passé. */
export async function projetsParId(ids: string[]): Promise<Projet[]> {
  const projets = await lisProjets();
  return ids.flatMap((id) => projets.find((projet) => projet.id === id) ?? []);
}

/** Seulement ce que montrent les cartes : le récit ne part pas vers le navigateur. */
export function resumeProjet({ id, nom, fait, categories, image, ratio, fondu }: ResumeProjet): ResumeProjet {
  return { id, nom, fait, categories, image, ratio, fondu };
}

function depuisStrapi(fiche: ProjetStrapi): Projet {
  const { slug, nom, suiviTitre, suiviTexte } = fiche;
  const image = visuel(fiche.image);
  const categories = rangees(fiche.prestations).map((prestation) => prestation.nom);
  const points = lignes(fiche.suiviPoints);
  return {
    id: slug,
    nom,
    fait: fiche.resume ?? "",
    categories,
    image,
    ratio: proportions(slug, image),
    fondu: Boolean(fiche.photoSurFondBlanc),
    titre: fiche.titre || nom,
    intro: fiche.intro ?? "",
    faits: faits(fiche, categories),
    captures: visuels(fiche.captures),
    suivi:
      suiviTitre || suiviTexte || points.length > 0
        ? { titre: suiviTitre ?? "", texte: suiviTexte ?? "", points }
        : null,
    seo: seo(fiche.seo),
  };
}

/** La fiche : les lignes saisies, puis « Prestations » et « Site ». */
function faits({ faits, masquerPrestations, site }: ProjetStrapi, categories: string[]): Fait[] {
  const tous: Fait[] = faits.map(({ nom, valeur, adresse }) => ({ nom, valeur, href: adresse || undefined }));
  if (!masquerPrestations && categories.length > 0) {
    // U+2060 : pas de retour à la ligne après le trait d'union de « E-commerce »
    tous.push({ nom: "Prestations", valeur: categories.join(", ").replace("E-c", "E-\u2060c") });
  }
  const client = lien(site);
  if (client) tous.push({ nom: "Site", valeur: client.texte, href: client.href });
  return tous;
}

/**
 * Proportions de la photo. Celles de src/content sont arrondies : on les garde
 * tant que la photo est la même, pour ne pas décaler le mur d'un demi-pixel.
 */
function proportions(id: string, image: Visuel | null): number {
  if (!image?.largeur || !image.hauteur) return 1;
  const exactes = image.largeur / image.hauteur;
  const arrondies = projetsLocaux.find((projet) => projet.id === id)?.ratio;
  return arrondies && Math.abs(arrondies - exactes) < 0.01 ? arrondies : exactes;
}

function depuisLocal(projet: ProjetLocal): Projet {
  const { id, nom, fait, categories, image, ratio, fondu = false } = projet;
  const { presentation, captures = [], suivi } = pageProjet(projet);
  return {
    id,
    nom,
    fait,
    categories,
    image: visuelLocal(image, nom),
    ratio,
    fondu,
    ...presentation,
    captures: captures.map(({ src, alt }) => visuelLocal(src, alt)),
    suivi: suivi ?? null,
    seo: reglagesSeo[`/portfolio/${id}`] ?? {},
  };
}
