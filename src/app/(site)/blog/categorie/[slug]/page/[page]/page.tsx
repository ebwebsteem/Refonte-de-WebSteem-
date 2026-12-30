import { ListeBlog, numeroDePage } from "../../../../ListeBlog";
import { generateMetadata as metadonneesCategorie, generateStaticParams as slugsCategories } from "../../page";

type Props = PageProps<"/blog/categorie/[slug]/page/[page]">;

export const ensureStatic = "navigation";

export async function generateStaticParams() {
  return (await slugsCategories()).map(({ slug }) => ({ slug, page: "2" }));
}

export async function generateMetadata({ params, ...props }: Props) {
  const { slug, page } = await params;
  const { title, description } = await metadonneesCategorie({ params, ...props });
  return {
    title: `${title}, page ${page}`,
    description,
    alternates: { canonical: `/blog/categorie/${slug}/page/${page}` },
  };
}

export default async function PageCategorieSuite({ params }: Props) {
  const { slug, page } = await params;
  return <ListeBlog categorie={slug} page={numeroDePage(page)} />;
}
