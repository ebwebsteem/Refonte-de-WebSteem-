import type { Metadata } from "next";
import { pageBlog } from "@/content/pages/blog";
import { ListeBlog } from "./ListeBlog";

export const metadata: Metadata = {
  title: pageBlog.nom,
  description: pageBlog.intro,
  alternates: { canonical: "/blog" },
};

export default function PageBlog() {
  return <ListeBlog />;
}
