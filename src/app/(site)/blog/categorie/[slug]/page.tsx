import type { Metadata } from "next";
import { pageBlog } from "@/content/pages/blog";
import { getCategories } from "@/lib/articles";
import { ListeBlog } from "../../ListeBlog";

type Props = PageProps<"/blog/categorie/[slug]">;

export const ensureStatic = "navigation";
/** La page arrive d'un bloc, sans écran d'attente : c'est ce qui permet la vraie 404. */
export const instant = false;

export async function generateStaticParams() {
  const slugs = (await getCategories()).map(({ slug }) => ({ slug }));
  // Next demande au moins une adresse : sans catégorie, celle-ci répond « introuvable »
  return slugs.length > 0 ? slugs : [{ slug: "aucune" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const categorie = (await getCategories()).find((c) => c.slug === slug);
  return {
    title: categorie ? `${categorie.nom}, ${pageBlog.nom.toLowerCase()}` : pageBlog.nom,
    description: pageBlog.intro,
    alternates: { canonical: `/blog/categorie/${slug}` },
  };
}

export default async function PageCategorie({ params }: Props) {
  return <ListeBlog categorie={(await params).slug} />;
}
