/** Textes des pages dont la mise en page est dans le code. */
import "server-only";
import { pageBlog } from "@/content/pages/blog";
import { pageContact } from "@/content/pages/contact";
import { pageFaq } from "@/content/pages/faq";
import { pagePlan } from "@/content/pages/plan";
import { pageProjets } from "@/content/pages/projets";
import { pageReferences } from "@/content/pages/references";
import { pageRendezVous } from "@/content/pages/rendez-vous";
import type { LienTexte, TextesPage } from "@/types/contenus";
import type { PageStrapi } from "@/types/strapi";
import { lien, SEO, seo, seoLocal } from "./champs";
import { lisFiches } from "./lecture";
import { sansMentions } from "./mentions";

/** Ces mêmes textes dans src/content. Leurs adresses sont celles des pages qui existent. */
const locaux = sansMentions<Record<string, TexteLocal>>({
  "/portfolio": pageProjets,
  "/references": { ...pageReferences, titreSection: pageReferences.avis.titre, encadre: pageReferences.fin },
  "/blog": pageBlog,
  "/faq": { ...pageFaq, encadre: pageFaq.aide },
  "/contact": {
    ...pageContact,
    encadre: { ...pageContact.coordonnees, texte: pageContact.coordonnees.bureaux.join("\n") },
  },
  "/rendez-vous": pageRendezVous,
  "/plan-du-site": { ...pagePlan, titre: pagePlan.nom },
});

interface TexteLocal {
  nom: string;
  titre: string;
  intro?: string;
  titreSection?: string;
  encadre?: { titre?: string; texte: string; lien: LienTexte };
  /** Pour les moteurs de recherche, quand la page n'a pas d'introduction */
  description?: string;
}

/** Toutes les pages en ligne. */
export async function lisPages(): Promise<TextesPage[]> {
  const fiches = await lisFiches<PageStrapi>("pages", {
    populate: { encadre: { populate: { lien: true } }, seo: SEO },
  });
  if (!fiches) return Object.keys(locaux).map(depuisLocal);
  return fiches.filter(({ adresse }) => adresse in locaux).map(depuisStrapi);
}

/** Les textes d'une page, ou undefined si elle n'est pas publiée. */
export async function lisTextes(adresse: string): Promise<TextesPage | undefined> {
  return (await lisPages()).find((page) => page.adresse === adresse);
}

function depuisStrapi(fiche: PageStrapi): TextesPage {
  const { adresse, titre, intro, titreSection, encadre } = fiche;
  const nom = fiche.nom || locaux[adresse].nom;
  return {
    adresse,
    nom,
    titre: titre || nom,
    intro: intro ?? "",
    titreSection: titreSection ?? "",
    encadre: { titre: encadre?.titre ?? "", texte: encadre?.texte ?? "", lien: lien(encadre?.lien) },
    seo: seo(fiche.seo),
  };
}

function depuisLocal(adresse: string): TextesPage {
  const { nom, titre, intro = "", titreSection = "", encadre, description } = locaux[adresse];
  return {
    adresse,
    nom,
    titre: titre || nom,
    intro,
    titreSection,
    encadre: { titre: encadre?.titre ?? "", texte: encadre?.texte ?? "", lien: encadre?.lien ?? null },
    seo: { metaDescription: description, ...seoLocal(adresse) },
  };
}
