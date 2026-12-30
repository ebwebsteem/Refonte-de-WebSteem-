import { pageBlog } from "@/content/pages/blog";
import { metadonnees } from "@/lib/seo";
import { ListeBlog } from "./ListeBlog";

export const generateMetadata = () => metadonnees({ adresse: "/blog", titre: pageBlog.nom, description: pageBlog.intro });

export default function PageBlog() {
  return <ListeBlog />;
}
