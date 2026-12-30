import { metadonneesPage } from "@/lib/page";
import { ListeBlog } from "./ListeBlog";

export const generateMetadata = () => metadonneesPage("/blog");

export default function PageBlog() {
  return <ListeBlog />;
}
