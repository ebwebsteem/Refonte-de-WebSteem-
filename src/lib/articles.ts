/**
 * Articles du blog : Strapi d'abord, sinon les articles de src/content/articles.ts.
 *
 * Les pages passent par ici et ne savent pas d'où vient un article : le site
 * s'affiche donc aussi quand Strapi est éteint ou encore vide.
 */
import "server-only";
import type { BlocksContent } from "@strapi/blocks-react-renderer";
import { cacheLife, cacheTag } from "next/cache";
import { articlesLocaux, type ArticleLocal, type PartieArticle } from "@/content/articles";
import type { ReglageSeo } from "@/content/seo";
import type { LienTexte } from "@/content/types";
import type { Article, StrapiCollectionResponse } from "@/types/strapi";
import { ancres, type Partie } from "./ancres";
import { dateEnFrancais } from "./dates";
import { getArticleBySlug, getArticles, getArticleSlugs, getCategoriesWithCount } from "./strapi/blog";
import { fetchStrapi, getStrapiMediaUrl } from "./strapi/client";

/** Ce qu'il faut pour présenter un article dans une liste. */
export interface ResumeArticle {
  slug: string;
  titre: string;
  /** Date déjà écrite en français, ex. « 8 septembre 2026 » */
  date: string | null;
  /** La même, AAAA-MM-JJ */
  publieLe: string | null;
  image: string | null;
}

/** Un article entier. Son texte vient soit de Strapi (blocs), soit de src/content/articles.ts. */
export interface ArticleComplet extends ResumeArticle {
  auteur: string | null;
  sommaire: Partie[];
  texte: { blocs: BlocksContent } | { chapo: string; parties: PartieArticle[] };
  /** Lien à la fin de l'article, à côté du bouton de rendez-vous */
  site?: LienTexte;
  /** Premières lignes : la description, quand aucune n'est saisie */
  resume: string;
  /** Réglages de référencement saisis dans Strapi, avec l'article */
  seo?: Omit<ReglageSeo, "masquer">;
}

function depuisStrapi({ slug, titre, datePublication, image }: Article): ResumeArticle {
  return {
    slug,
    titre,
    date: datePublication && dateEnFrancais(datePublication),
    publieLe: datePublication,
    image: getStrapiMediaUrl(image?.url),
  };
}

function depuisLocal({ slug, titre, date, image }: ArticleLocal): ResumeArticle {
  return { slug, titre, date: dateEnFrancais(date), publieLe: date, image };
}

/**
 * Strapi a-t-il quelque chose à cette adresse ? À vérifier avant d'appeler les
 * fonctions de strapi/blog.ts : pendant un build, Next arrête tout dès qu'une
 * fonction « use cache » lève une erreur, même si la page la rattrape. Ici,
 * l'erreur ne sort pas du cache.
 *
 * Un oui vaut une heure. Un non ne vaut qu'une minute, pour que le blog revienne
 * vite quand Strapi redémarre.
 *
 * Si Strapi tombe juste après un oui, l'erreur remonte : Next garde alors en
 * ligne la dernière bonne version de la page.
 */
async function strapiFournit(chemin: "/api/articles" | "/api/categories"): Promise<boolean> {
  "use cache";
  cacheTag("articles", "categories");
  try {
    const question = new URLSearchParams({ "fields[0]": "slug", "pagination[pageSize]": "1" });
    const { data } = await fetchStrapi<StrapiCollectionResponse<{ slug: string }>>(chemin, question);
    if (data.length > 0) {
      cacheLife("hours");
      return true;
    }
  } catch {
    // Strapi éteint ou accès refusé : même réponse qu'un Strapi vide
  }
  cacheLife("minutes");
  return false;
}

/** Les articles montrés sur l'accueil. */
export async function getDerniersArticles(nombre: number): Promise<ResumeArticle[]> {
  if (await strapiFournit("/api/articles")) {
    return (await getArticles({ pageSize: nombre })).articles.map(depuisStrapi);
  }
  // Le premier article local présente Cap Croissance, qui a déjà sa section sur l'accueil
  return articlesLocaux.slice(1, 1 + nombre).map(depuisLocal);
}

/** Une page de la liste du blog, avec ou sans filtre de catégorie. */
export async function getListeArticles({ page = 1, categorie }: { page?: number; categorie?: string }) {
  if (await strapiFournit("/api/articles")) {
    const { articles, pagination } = await getArticles({ page, categorySlug: categorie });
    return { articles: articles.map(depuisStrapi), aLaSuite: page < pagination.pageCount };
  }
  // Les articles locaux tiennent sur une page et n'ont pas de catégorie
  return { articles: page === 1 && !categorie ? articlesLocaux.map(depuisLocal) : [], aLaSuite: false };
}

/** Catégories qui contiennent au moins un article. Vide tant que Strapi n'en a pas. */
export async function getCategories(): Promise<{ slug: string; nom: string }[]> {
  if (!(await strapiFournit("/api/categories"))) return [];
  return (await getCategoriesWithCount()).map(({ slug, nom }) => ({ slug, nom }));
}

export async function getSlugs(): Promise<string[]> {
  return (await strapiFournit("/api/articles")) ? getArticleSlugs() : articlesLocaux.map(({ slug }) => slug);
}

/** Tous les articles en ligne, pour le plan du site. */
export async function getTousLesArticles(): Promise<ResumeArticle[]> {
  if (!(await strapiFournit("/api/articles"))) return articlesLocaux.map(depuisLocal);
  // Strapi donne 100 articles au plus par réponse
  const lit = (page: number) => getArticles({ page, pageSize: 100 });
  const { articles, pagination } = await lit(1);
  const suite = await Promise.all(Array.from({ length: pagination.pageCount - 1 }, (_, i) => lit(i + 2)));
  return [articles, ...suite.map((page) => page.articles)].flat().map(depuisStrapi);
}

/** Un article entier, ou null si l'adresse ne correspond à rien. */
export async function getArticle(slug: string): Promise<ArticleComplet | null> {
  const local = articlesLocaux.find((a) => a.slug === slug);
  if (await strapiFournit("/api/articles")) {
    const article = await getArticleBySlug(slug);
    // Strapi n'a pas de champ pour ce lien : il reste dans src/content/articles.ts
    return article && { ...complet(article), site: local?.site };
  }
  if (!local) return null;
  const { chapo, parties, site } = local;
  return {
    ...depuisLocal(local),
    auteur: "Emmanuel Bertrand",
    sommaire: ancres(parties.map(({ titre }) => titre)),
    texte: { chapo, parties },
    site,
    resume: chapo,
  };
}

/** Texte brut d'un bloc Strapi et de ses enfants. */
function texteBrut(noeud: { text?: string; children?: unknown[] }): string {
  return noeud.text ?? (noeud.children ?? []).map((n) => texteBrut(n as typeof noeud)).join("");
}

/** Les 150 premiers caractères au plus, sans couper un mot. */
function debut(texte: string): string {
  const propre = texte.replace(/\s+/g, " ").trim();
  return propre.length <= 150 ? propre : `${propre.slice(0, 150).replace(/\s\S*$/, "")}…`;
}

function complet(article: Article): ArticleComplet {
  const { contenu = [], auteur, seo } = article;
  const blocs = contenu as BlocksContent;
  const estPartie = (bloc: BlocksContent[number]) => bloc.type === "heading" && bloc.level <= 2;
  const sommaire = ancres(blocs.filter(estPartie).map((bloc) => texteBrut(bloc).trim()));
  let rang = 0;

  return {
    ...depuisStrapi(article),
    auteur: auteur?.nom ?? null,
    sommaire,
    texte: {
      blocs: blocs.map((bloc) => {
        // Le titre reçoit l'ancre du sommaire, l'image une adresse complète
        if (estPartie(bloc)) return { ...bloc, id: sommaire[rang++].id };
        if (bloc.type !== "image") return bloc;
        return { ...bloc, image: { ...bloc.image, url: getStrapiMediaUrl(bloc.image.url) ?? bloc.image.url } };
      }),
    },
    resume: debut(blocs.filter((bloc) => bloc.type === "paragraph").map(texteBrut).join(" ")),
    seo: seo && { ...seo, shareImage: getStrapiMediaUrl(seo.shareImage?.url) },
  };
}
