import type { Metadata } from "next";
import { CorpsArticle } from "@/components/sections/CorpsArticle";
import { PhotoLarge } from "@/components/sections/PhotoLarge";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { pageArticle } from "@/content/pages/blog";
import { adressesConnues } from "@/lib/adresses";
import { article as donneesArticle, filDAriane } from "@/lib/donnees-structurees";
import { metadonnees, metadonneesIntrouvable } from "@/lib/seo";
import { lisArticle, lisArticles } from "@/lib/strapi/articles";
import { lisTextes } from "@/lib/strapi/pages";
import { introuvable } from "@/lib/strapi/redirections";
import { insecables } from "@/lib/typographie";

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
    article: { publieLe, auteur },
    seo,
  });
}

export default async function PageArticle({ params }: Props) {
  const article = (await trouve(params)) ?? (await introuvable(`/blog/${(await params).slug}`));
  const { slug, titre, date, auteur, image } = article;
  const blog = await lisTextes("/blog");

  return (
    <Page
      donnees={[
        filDAriane(...(blog ? [{ texte: blog.nom, href: "/blog" }] : []), { texte: titre, href: `/blog/${slug}` }),
        donneesArticle(article),
      ]}
    >
      <TitrePage
        variante="article"
        titre={insecables(titre)}
        surtitre={[date, auteur && `par ${auteur}`].filter(Boolean).join(", ")}
      />
      <PhotoLarge image={image} ratio={2.3} />
      <CorpsArticle article={article} textes={pageArticle} />
    </Page>
  );
}
