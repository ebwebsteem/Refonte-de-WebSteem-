import { adressesConnues } from "@/lib/adresses";
import { lisCategories } from "@/lib/strapi/articles";
import { ListeBlog } from "../../ListeBlog";
import { metadonneesCategorie } from "./metadonnees";

type Props = PageProps<"/blog/categorie/[slug]">;

export const ensureStatic = "navigation";
/** La page arrive d'un bloc, sans écran d'attente : c'est ce qui permet la vraie 404. */
export const instant = false;

export async function generateStaticParams() {
  return adressesConnues((await lisCategories()).map(({ slug }) => slug));
}

export const generateMetadata = async ({ params }: Props) => metadonneesCategorie((await params).slug);

export default async function PageCategorie({ params }: Props) {
  return <ListeBlog categorie={(await params).slug} />;
}
