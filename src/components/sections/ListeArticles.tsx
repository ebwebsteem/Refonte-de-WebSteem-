import Link from "next/link";
import type { LienTexte } from "@/content/types";
import type { ResumeArticle } from "@/lib/articles";
import filtre from "../ui/Filtres.module.css";
import { Lien } from "../ui/Lien";
import { LigneArticle } from "../ui/LigneArticle";
import { Section } from "../ui/Section";
import styles from "./ListeArticles.module.css";

type Props = {
  articles: ResumeArticle[];
  /** Catégories du blog ; la rangée n'apparaît pas s'il n'y en a aucune */
  categories: (LienTexte & { actif: boolean })[];
  suite?: LienTexte;
};

/** Articles du blog, du plus récent au plus ancien. */
export function ListeArticles({ articles, categories, suite }: Props) {
  return (
    <Section colle>
      {categories.length > 0 && (
        <nav className={filtre.filtres} aria-label="Catégories du blog">
          {categories.map(({ texte, href, actif }) => (
            <Link key={href} className={filtre.filtre} href={href} aria-current={actif ? "page" : undefined}>
              {texte}
            </Link>
          ))}
        </nav>
      )}
      <div>
        {articles.map((article) => (
          <LigneArticle key={article.slug} article={article} titre="h2" />
        ))}
      </div>
      {suite && (
        <p className={styles.suite}>
          <Lien href={suite.href}>{suite.texte}</Lien>
        </p>
      )}
    </Section>
  );
}
