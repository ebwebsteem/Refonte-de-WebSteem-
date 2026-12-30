/**
 * Articles du blog : Strapi d'abord, sinon les articles de src/content/articles.ts.
 *
 * Les pages passent par ici et ne savent pas d'où vient un article : le site
 * s'affiche donc aussi quand Strapi est éteint ou encore vide.
 */
import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { articlesLocaux, type ArticleLocal } from "@/content/articles";
import type { Article } from "@/types/strapi";
import { emptyArticlesPage, getArticles } from "./strapi/blog";
import { fetchStrapi, getStrapiMediaUrl, withFallback } from "./strapi/client";

/** Ce qu'il faut pour présenter un article dans une liste. */
export interface ResumeArticle {
  slug: string;
  titre: string;
  /** Date déjà écrite en français, ex. « 8 septembre 2026 » */
  date: string | null;
  image: string | null;
}

const enFrancais = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "UTC" });

function depuisStrapi({ slug, titre, datePublication, image }: Article): ResumeArticle {
  return {
    slug,
    titre,
    date: datePublication && enFrancais.format(new Date(datePublication)),
    image: getStrapiMediaUrl(image?.url),
  };
}

function depuisLocal({ slug, titre, date, image }: ArticleLocal): ResumeArticle {
  return { slug, titre, date, image };
}

/**
 * Strapi répond-il ? À vérifier avant d'appeler les fonctions de strapi/blog.ts :
 * pendant un build, Next arrête tout dès qu'une fonction « use cache » lève une
 * erreur, même si la page la rattrape. Ici, l'erreur ne sort pas du cache.
 *
 * Une réponse vaut une heure. Un échec ne vaut qu'une minute, pour que le blog
 * revienne vite quand Strapi redémarre.
 */
async function strapiRepond(): Promise<boolean> {
  "use cache";
  cacheTag("articles");
  try {
    await fetchStrapi("/api/articles", new URLSearchParams({ "fields[0]": "slug", "pagination[pageSize]": "1" }));
    cacheLife("hours");
    return true;
  } catch {
    cacheLife("minutes");
    return false;
  }
}

/** Les articles montrés sur l'accueil. */
export async function getDerniersArticles(nombre: number): Promise<ResumeArticle[]> {
  if (await strapiRepond()) {
    const { articles } = await withFallback(getArticles({ pageSize: nombre }), emptyArticlesPage);
    if (articles.length > 0) return articles.map(depuisStrapi);
  }
  // Le premier article local présente Cap Croissance, qui a déjà sa section sur l'accueil
  return articlesLocaux.slice(1, 1 + nombre).map(depuisLocal);
}
