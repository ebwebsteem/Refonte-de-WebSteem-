/** Articles du blog. */
import "server-only";
import type { BlocksContent } from "@strapi/blocks-react-renderer";
import { articlesLocaux, type ArticleLocal } from "@/content/articles";
import { ancres } from "@/lib/ancres";
import { dateEnFrancais } from "@/lib/dates";
import { visuelLocal } from "@/lib/visuels";
import type { ArticleComplet, Categorie, ResumeArticle } from "@/types/contenus";
import type { ArticleStrapi } from "@/types/strapi";
import { SEO, seo, VISUEL, visuel } from "./champs";
import { adresseMedia } from "./client";
import { lisFiches, type Question } from "./lecture";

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
    categorie: categorie ? { slug: categorie.slug, nom: categorie.nom } : null,
    masquer: Boolean(seo?.masquer),
  };
}

function depuisLocal({ slug, titre, date, image }: ArticleLocal): ResumeArticle {
  return {
    slug,
    titre,
    date: dateEnFrancais(date),
    publieLe: date,
    image: visuelLocal(image),
    categorie: null,
    masquer: false,
  };
}

/** Tous les articles en ligne, du plus récent au plus ancien. */
export async function lisArticles(): Promise<ResumeArticle[]> {
  const fiches = await lisFiches<ArticleStrapi>("articles", RESUME);
  return fiches ? fiches.map(depuisStrapi) : articlesLocaux.map(depuisLocal);
}

/** Les articles montrés sur l'accueil : les plus récents. */
export async function lisDerniersArticles(nombre: number): Promise<ResumeArticle[]> {
  const fiches = await lisFiches<ArticleStrapi>("articles", RESUME);
  if (fiches) return fiches.map(depuisStrapi).slice(0, nombre);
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

/** Un article entier, ou null si l'adresse ne correspond à rien. */
export async function lisArticle(slug: string): Promise<ArticleComplet | null> {
  // La liste d'abord : une adresse inventée ne fait pas de question de plus à Strapi
  const resume = (await lisArticles()).find((article) => article.slug === slug);
  if (!resume) return null;

  const local = articlesLocaux.find((article) => article.slug === slug);
  const fiches = await lisFiches<ArticleStrapi>("articles", {
    filters: { slug: { $eq: slug } },
    fields: ["titre", "slug", "datePublication", "contenu"],
    populate: { image: VISUEL, categorie: { fields: ["nom", "slug"] }, auteur: { fields: ["nom"] }, seo: SEO },
  });
  // Strapi n'a pas de champ pour ce lien : il reste dans src/content/articles.ts
  if (fiches) return fiches[0] ? { ...complet(fiches[0]), site: local?.site } : null;
  if (!local) return null;

  const { chapo, parties, site } = local;
  return {
    ...resume,
    auteur: "Emmanuel Bertrand",
    sommaire: ancres(parties.map(({ titre }) => titre)),
    texte: { chapo, parties },
    site,
    resume: chapo,
    seo: {},
  };
}

/** Texte brut d'un bloc et de ses enfants. */
function texteBrut(noeud: { text?: string; children?: unknown[] }): string {
  return noeud.text ?? (noeud.children ?? []).map((n) => texteBrut(n as typeof noeud)).join("");
}

/** Les 150 premiers caractères au plus, sans couper un mot. */
function debut(texte: string): string {
  const propre = texte.replace(/\s+/g, " ").trim();
  return propre.length <= 150 ? propre : `${propre.slice(0, 150).replace(/\s\S*$/, "")}…`;
}

function complet(article: ArticleStrapi): ArticleComplet {
  const blocs: BlocksContent = article.contenu ?? [];
  const estPartie = (bloc: BlocksContent[number]) => bloc.type === "heading" && bloc.level <= 2;
  const sommaire = ancres(blocs.filter(estPartie).map((bloc) => texteBrut(bloc).trim()));
  let rang = 0;

  return {
    ...depuisStrapi(article),
    auteur: article.auteur?.nom ?? null,
    sommaire,
    texte: {
      blocs: blocs.map((bloc) => {
        // Le titre reçoit l'ancre du sommaire, l'image une adresse complète
        if (estPartie(bloc)) return { ...bloc, id: sommaire[rang++].id };
        if (bloc.type !== "image") return bloc;
        return { ...bloc, image: { ...bloc.image, url: adresseMedia(bloc.image.url) } };
      }),
    },
    resume: debut(blocs.filter((bloc) => bloc.type === "paragraph").map(texteBrut).join(" ")),
    seo: seo(article.seo),
  };
}
