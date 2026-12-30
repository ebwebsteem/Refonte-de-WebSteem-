import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CorpsArticle } from "@/components/sections/CorpsArticle";
import { PhotoLarge } from "@/components/sections/PhotoLarge";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { pageArticle } from "@/content/pages/blog";
import { metadonneesIntrouvable } from "@/content/pages/introuvable";
import { site } from "@/content/site";
import { getArticle, getSlugs } from "@/lib/articles";
import { insecables } from "@/lib/typographie";

type Props = PageProps<"/blog/[slug]">;

/** Une adresse inconnue répond une vraie 404 ; un article ajouté après le build est construit à sa première visite. */
export const ensureStatic = "navigation";
/** La page arrive d'un bloc, sans écran d'attente : c'est ce qui permet la vraie 404. */
export const instant = false;

export const generateStaticParams = async () => (await getSlugs()).map((slug) => ({ slug }));

async function trouve(params: Props["params"]) {
  const { slug } = await params;
  return getArticle(slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await trouve(params);
  if (!article) return metadonneesIntrouvable;
  const { slug, titre, image, auteur, referencement: seo } = article;
  return {
    title: seo.titre ? { absolute: seo.titre } : titre,
    description: seo.description,
    alternates: { canonical: seo.canonique || `/blog/${slug}` },
    openGraph: {
      type: "article",
      title: seo.titre ?? titre,
      description: seo.description,
      url: `/blog/${slug}`,
      publishedTime: seo.publieLe ?? undefined,
      authors: auteur ?? undefined,
      images: image ?? undefined,
    },
  };
}

export default async function PageArticle({ params }: Props) {
  const article = (await trouve(params)) ?? notFound();
  const { slug, titre, date, auteur, image, referencement } = article;

  // Données pour les moteurs de recherche (schema.org)
  const donnees = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: titre,
    description: referencement.description,
    datePublished: referencement.publieLe ?? undefined,
    author: auteur ? { "@type": "Person", name: auteur } : undefined,
    image: image ? new URL(image, site.url).href : undefined,
    mainEntityOfPage: `${site.url}/blog/${slug}`,
  };

  return (
    <Page>
      <script
        type="application/ld+json"
        // « < » est remplacé pour qu'un titre ne puisse pas fermer la balise
        dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees).replace(/</g, "\\u003c") }}
      />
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
