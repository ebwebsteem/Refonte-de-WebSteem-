import type { Metadata } from "next";
import { metadonnees, metadonneesIntrouvable } from "@/lib/seo";
import { lisTextes } from "@/lib/strapi/pages";
import { ListeBlog, numeroDePage } from "../../ListeBlog";

type Props = PageProps<"/blog/page/[page]">;

export const ensureStatic = "navigation";
/** La page arrive d'un bloc, sans écran d'attente : c'est ce qui permet la vraie 404. */
export const instant = false;

// Next demande au moins une adresse à construire ; les suivantes le sont à la première visite
export const generateStaticParams = () => [{ page: "2" }];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [{ page }, blog] = await Promise.all([params, lisTextes("/blog")]);
  if (!blog) return metadonneesIntrouvable;
  return metadonnees({
    adresse: `/blog/page/${page}`,
    titre: `${blog.nom}, page ${page}`,
    description: `${blog.intro || blog.titre} Page ${page}.`,
    seo: { masquer: blog.seo.masquer },
  });
}

export default async function PageBlogSuite({ params }: Props) {
  return <ListeBlog page={numeroDePage((await params).page)} />;
}
