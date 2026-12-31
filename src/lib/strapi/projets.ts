/** Projets de l'agence et prestations. */
import "server-only";
import { pageProjet } from "@/content/pages/projet";
import { projets as projetsLocaux, type Projet as ProjetLocal } from "@/content/projets";
import { visuelLocal } from "@/lib/visuels";
import type { Fait, Projet, ResumeProjet, Visuel } from "@/types/contenus";
import type { ProjetStrapi } from "@/types/strapi";
import { complets, lien, lignes, rangees, SEO, seo, seoLocal, VISUEL, visuel, visuels } from "./champs";
import { lisFiches } from "./lecture";
import { sansMentions } from "./mentions";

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
  if (fiches) return rangees(complets(fiches, "nom")).map(depuisStrapi);
  return complets(sansMentions(projetsLocaux), "nom").map(depuisLocal);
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
  const categories = rangees(complets(fiche.prestations, "nom")).map((prestation) => prestation.nom);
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
    suivi: suivi({ titre: suiviTitre ?? "", texte: suiviTexte ?? "", points }),
    seo: seo(fiche.seo),
  };
}

/** Un titre seul n'annonce rien : sans texte ni point, il n'y a pas de suivi. */
function suivi(champ: Projet["suivi"] | undefined): Projet["suivi"] {
  return champ && (champ.texte || champ.points.length > 0) ? champ : null;
}

/** La fiche : les lignes saisies, puis « Prestations » et « Site ». */
function faits({ faits, masquerPrestations, site }: ProjetStrapi, categories: string[]): Fait[] {
  const tous: Fait[] = complets(faits, "nom", "valeur").map(({ nom, valeur, adresse }) => ({ nom, valeur, href: adresse || undefined }));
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
  const page = sansMentions(pageProjet(projet));
  const { titre, intro, faits } = page.presentation;
  return {
    id,
    nom,
    fait,
    categories,
    image: visuelLocal(image, nom),
    ratio,
    fondu,
    titre: titre || nom,
    intro,
    faits: complets(faits, "nom", "valeur"),
    captures: (page.captures ?? []).map(({ src, alt }) => visuelLocal(src, alt)),
    suivi: suivi(page.suivi),
    seo: seoLocal(`/portfolio/${id}`),
  };
}
