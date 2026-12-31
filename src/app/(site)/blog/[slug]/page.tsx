import type { Metadata } from "next";
import { ArticleBlog } from "@/components/sections/ArticleBlog";
import { MemeTheme } from "@/components/sections/MemeTheme";
import { Page } from "@/components/structure/Page";
import { pageArticle } from "@/content/pages/blog";
import { adressesConnues } from "@/lib/adresses";
import { article as donneesArticle, filDAriane } from "@/lib/donnees-structurees";
import { metadonnees, metadonneesIntrouvable } from "@/lib/seo";
import { lisArticle, lisArticles, lisAutour, lisCategories } from "@/lib/strapi/articles";
import { lisTextes } from "@/lib/strapi/pages";
import { introuvable } from "@/lib/strapi/redirections";

type Props = PageProps<"/blog/[slug]">;

/** Une adresse inconnue répond une vraie 404 ; un article ajouté après le build est construit à sa première visite. */
export const ensureStatic = "navigation";
/** La page arrive d'un bloc, sans écran d'attente : c'est ce qui permet la vraie 404. */
export const instant = false;

export const generateStaticParams = async () => adressesConnues((await lisArticles()).map(({ slug }) => slug));

async function trouve(params: Props["params"]) {
  const { slug } = await params;
  return lisArticle(slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await trouve(params);
  if (!article) return metadonneesIntrouvable;
  const { slug, titre, resume, image, publieLe, auteur, seo } = article;
  return metadonnees({
    adresse: `/blog/${slug}`,
    titre,
    description: resume,
    image,
    article: { publieLe, auteur: auteur?.nom ?? null },
    seo,
  });
}

export default async function PageArticle({ params }: Props) {
  const article = (await trouve(params)) ?? (await introuvable(`/blog/${(await params).slug}`));
  const { slug, titre, categorie } = article;
  const [blog, autour, categories] = await Promise.all([lisTextes("/blog"), lisAutour(article), lisCategories()]);

  // Sans la page du blog, celles des catégories sont fermées aussi
  const rubriques = (blog ? categories : []).map((une) => ({
    texte: une.nom,
    href: `/blog/categorie/${une.slug}`,
    actif: une.slug === categorie?.slug,
  }));
  const chemin = blog ? [{ texte: blog.nom, href: "/blog" }, ...rubriques.filter(({ actif }) => actif)] : [];

  return (
    <Page donnees={[filDAriane(...chemin, { texte: titre, href: `/blog/${slug}` }), donneesArticle(article)]}>
      <ArticleBlog article={article} autour={autour} chemin={chemin} categories={rubriques} textes={pageArticle} />
      <MemeTheme titre={pageArticle.proches} articles={autour.proches} />
    </Page>
  );
}
