/** Articles du blog. */
import "server-only";
import * as local from "@/content/articles";
import { equipe } from "@/content/equipe";
import { ancres } from "@/lib/ancres";
import { miseEnForme, texteBrut } from "@/lib/blocs";
import { dateEnFrancais } from "@/lib/dates";
import { profilLinkedin } from "@/lib/linkedin";
import { nouvelleAdresse, type Redirection } from "@/lib/redirections";
import { visuelLocal } from "@/lib/visuels";
import type { ArticleComplet, Auteur, AutourArticle, Categorie, ResumeArticle } from "@/types/contenus";
import type { ArticleStrapi } from "@/types/strapi";
import { complets, SEO, seo, VISUEL, visuel } from "./champs";
import { adresseMedia } from "./client";
import { lisFiches, type Question } from "./lecture";
import { sansMentions } from "./mentions";
import { lisRedirections } from "./redirections";

const articlesLocaux = sansMentions(local.articlesLocaux);

/** Nombre d'articles par page de la liste. */
const PAR_PAGE = 9;

const RESUME: Question = {
  fields: ["titre", "slug", "datePublication"],
  populate: { image: VISUEL, categorie: { fields: ["nom", "slug"] }, seo: { fields: ["masquer"] } },
  // Du plus récent au plus ancien ; createdAt départage deux articles du même jour
  sort: ["datePublication:desc", "createdAt:desc"],
};

function depuisStrapi({ slug, titre, datePublication, image, categorie, seo }: ArticleStrapi): ResumeArticle {
  return {
    slug,
    titre,
    date: datePublication && dateEnFrancais(datePublication),
    publieLe: datePublication,
    image: visuel(image),
    categorie: categorie?.nom ? { slug: categorie.slug, nom: categorie.nom } : null,
    masquer: Boolean(seo?.masquer),
  };
}

function depuisLocal({ slug, titre, date, image }: local.ArticleLocal): ResumeArticle {
  return {
    slug,
    titre,
    date: dateEnFrancais(date),
    publieLe: date,
    image: { ...image, alt: "" },
    categorie: null,
    masquer: false,
  };
}

/** Tous les articles en ligne, du plus récent au plus ancien. */
export async function lisArticles(): Promise<ResumeArticle[]> {
  const fiches = await lisFiches<ArticleStrapi>("articles", RESUME);
  return fiches ? complets(fiches, "titre").map(depuisStrapi) : complets(articlesLocaux, "titre").map(depuisLocal);
}

/** Les articles montrés sur l'accueil : les plus récents. */
export async function lisDerniersArticles(nombre: number): Promise<ResumeArticle[]> {
  const fiches = await lisFiches<ArticleStrapi>("articles", RESUME);
  if (fiches) return complets(fiches, "titre").map(depuisStrapi).slice(0, nombre);
  // Dans src/content, le premier article présente Cap Croissance, déjà montrée juste au-dessus
  return articlesLocaux.slice(1, 1 + nombre).map(depuisLocal);
}

/** Une page de la liste du blog, avec ou sans filtre de catégorie. */
export async function lisListeArticles({ page = 1, categorie }: { page?: number; categorie?: string }) {
  const tous = await lisArticles();
  const choisis = categorie ? tous.filter((article) => article.categorie?.slug === categorie) : tous;
  const fin = page * PAR_PAGE;
  return { articles: choisis.slice(fin - PAR_PAGE, fin), aLaSuite: fin < choisis.length };
}

/** Catégories qui contiennent au moins un article, par ordre alphabétique. */
export async function lisCategories(): Promise<Categorie[]> {
  const trouvees = new Map<string, Categorie>();
  for (const { categorie } of await lisArticles()) if (categorie) trouvees.set(categorie.slug, categorie);
  return [...trouvees.values()].sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
}

/** Ce qui entoure un article : ses voisins dans le temps, les plus récents, et trois du même thème. */
export async function lisAutour({ slug, categorie }: ResumeArticle): Promise<AutourArticle> {
  const tous = await lisArticles();
  const rang = tous.findIndex((article) => article.slug === slug);
  const autres = tous.filter((article) => article.slug !== slug);
  const duTheme = (article: ResumeArticle) => Boolean(categorie) && article.categorie?.slug === categorie?.slug;
  return {
    precedent: tous[rang + 1] ?? null,
    suivant: tous[rang - 1] ?? null,
    recents: autres.slice(0, 4),
    proches: [...autres.filter(duTheme), ...autres.filter((article) => !duTheme(article))].slice(0, 3),
  };
}

/** Un article entier, ou null si l'adresse ne correspond à rien. */
export async function lisArticle(slug: string): Promise<ArticleComplet | null> {
  // La liste d'abord : une adresse inventée ne fait pas de question de plus à Strapi
  const resume = (await lisArticles()).find((article) => article.slug === slug);
  if (!resume) return null;

  const article = articlesLocaux.find((un) => un.slug === slug);
  const fiches = await lisFiches<ArticleStrapi>("articles", {
    filters: { slug: { $eq: slug } },
    fields: ["titre", "slug", "datePublication", "contenu", "tempsLecture"],
    populate: {
      image: VISUEL,
      categorie: { fields: ["nom", "slug"] },
      auteur: { fields: ["nom", "bio", "linkedin"], populate: { photo: VISUEL } },
      seo: SEO,
    },
  });
  // Strapi n'a pas de champ pour ce lien : il reste dans src/content/articles.ts
  if (fiches) return fiches[0] ? { ...complet(fiches[0], await lisRedirections()), site: article?.site } : null;
  if (!article) return null;

  const { chapo, site } = article;
  const parties = complets(article.parties, "titre", "texte");
  return {
    ...resume,
    auteur: auteurLocal(),
    minutes: null,
    sommaire: ancres(parties.map(({ titre }) => titre)),
    texte: { chapo, parties },
    site,
    resume: chapo,
    seo: {},
  };
}

function auteur(fiche: ArticleStrapi["auteur"]): Auteur | null {
  if (!fiche?.nom) return null;
  const { nom, photo, bio, linkedin } = fiche;
  return { nom, photo: visuel(photo), presentation: bio ?? "", linkedin: profilLinkedin(linkedin) };
}

/** Les articles de src/content sont tous d'Emmanuel, le premier de l'équipe. */
function auteurLocal(): Auteur {
  const { nom, photo, presentation = "", linkedin } = sansMentions(equipe[0]);
  return { nom, photo: visuelLocal(photo, nom), presentation, linkedin: profilLinkedin(linkedin) };
}

/** Les 150 premiers caractères au plus, sans couper un mot. */
function debut(texte: string): string {
  const propre = texte.replace(/\s+/g, " ").trim();
  return propre.length <= 150 ? propre : `${propre.slice(0, 150).replace(/\s\S*$/, "")}…`;
}

function complet(article: ArticleStrapi, redirections: Redirection[]): ArticleComplet {
  const contenu = article.contenu ?? [];
  const { blocs, sommaire } = miseEnForme(contenu, {
    image: adresseMedia,
    // Les articles repris de l'ancien site mènent à ses adresses : on évite le détour
    lien: (url) => (url.startsWith("/") && nouvelleAdresse(url, redirections)) || url,
  });

  return {
    ...depuisStrapi(article),
    auteur: auteur(article.auteur),
    minutes: article.tempsLecture || null,
    sommaire,
    texte: { blocs },
    resume: debut(contenu.filter((bloc) => bloc.type === "paragraph").map(texteBrut).join(" ")),
    seo: seo(article.seo),
  };
}
