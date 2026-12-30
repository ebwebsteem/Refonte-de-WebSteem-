import { notFound } from "next/navigation";
import { ListeArticles } from "@/components/sections/ListeArticles";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { blog, filDAriane } from "@/lib/donnees-structurees";
import { lisCategories, lisListeArticles } from "@/lib/strapi/articles";
import { lisTextes } from "@/lib/strapi/pages";
import { introuvable } from "@/lib/strapi/redirections";

type Props = { page?: number; categorie?: string };

/** Contenu commun aux quatre adresses de la liste : tout le blog ou une catégorie, première page ou suivantes. */
export async function ListeBlog({ page = 1, categorie }: Props) {
  const base = categorie ? `/blog/categorie/${categorie}` : "/blog";
  const adresse = page > 1 ? `${base}/page/${page}` : base;
  const { nom, titre, intro } = (await lisTextes("/blog")) ?? (await introuvable(adresse));
  const [{ articles, aLaSuite }, categories] = await Promise.all([
    lisListeArticles({ page, categorie }),
    lisCategories(),
  ]);
  // Une catégorie ou une page sans article n'existe pas ; le blog, lui, peut être vide
  if (articles.length === 0 && (categorie || page > 1)) await introuvable(adresse);

  const filtres = categories.map(({ slug, nom }) => ({
    texte: nom,
    href: `/blog/categorie/${slug}`,
    actif: slug === categorie,
  }));

  const chemin = [{ texte: nom, href: "/blog" }];
  if (categorie) chemin.push({ texte: categories.find((c) => c.slug === categorie)?.nom ?? categorie, href: base });
  if (page > 1) chemin.push({ texte: `Page ${page}`, href: adresse });

  return (
    <Page donnees={[filDAriane(...chemin), blog(nom, intro, articles)]}>
      <TitrePage titre={titre} intro={intro} />
      <ListeArticles
        articles={articles}
        categories={filtres.length > 0 ? [{ texte: "Tout", href: "/blog", actif: !categorie }, ...filtres] : []}
        suite={aLaSuite ? { texte: "Articles suivants", href: `${base}/page/${page + 1}` } : undefined}
      />
    </Page>
  );
}

/** Numéro lu dans l'adresse. La première page a déjà la sienne, sans numéro. */
export function numeroDePage(texte: string): number {
  return /^([2-9]|[1-9]\d+)$/.test(texte) ? Number(texte) : notFound();
}
