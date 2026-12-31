import { ListeBlog, numeroDePage } from "../../../../ListeBlog";
import { metadonneesCategorie } from "../../metadonnees";
import { generateStaticParams as slugsCategories } from "../../page";

type Props = PageProps<"/blog/categorie/[slug]/page/[page]">;

export const ensureStatic = "navigation";
/** La page arrive d'un bloc, sans écran d'attente : c'est ce qui permet la vraie 404. */
export const instant = false;

export async function generateStaticParams() {
  return (await slugsCategories()).map(({ slug }) => ({ slug, page: "2" }));
}

export async function generateMetadata({ params }: Props) {
  const { slug, page } = await params;
  return metadonneesCategorie(slug, page);
}

export default async function PageCategorieSuite({ params }: Props) {
  const { slug, page } = await params;
  return <ListeBlog categorie={slug} page={numeroDePage(page)} />;
}
