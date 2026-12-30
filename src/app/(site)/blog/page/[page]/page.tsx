import type { Metadata } from "next";
import { pageBlog } from "@/content/pages/blog";
import { ListeBlog, numeroDePage } from "../../ListeBlog";

type Props = PageProps<"/blog/page/[page]">;

export const ensureStatic = "navigation";
/** La page arrive d'un bloc, sans écran d'attente : c'est ce qui permet la vraie 404. */
export const instant = false;

// Next demande au moins une adresse à construire ; les suivantes le sont à la première visite
export const generateStaticParams = () => [{ page: "2" }];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `${pageBlog.nom}, page ${page}`,
    description: pageBlog.intro,
    alternates: { canonical: `/blog/page/${page}` },
  };
}

export default async function PageBlogSuite({ params }: Props) {
  return <ListeBlog page={numeroDePage((await params).page)} />;
}
