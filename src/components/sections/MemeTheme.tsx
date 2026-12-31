import type { ResumeArticle } from "@/types/contenus";
import { LigneArticle } from "../ui/LigneArticle";
import { Section } from "../ui/Section";
import texteCommun from "../ui/texte.module.css";

type Props = { titre: string; articles: ResumeArticle[] };

/** Sous un article, d'autres articles à lire. */
export function MemeTheme({ titre, articles }: Props) {
  if (articles.length === 0) return null;
  return (
    <Section ton="brume">
      <h2 className={texteCommun.titreListe}>{titre}</h2>
      <div>
        {articles.map((article) => (
          <LigneArticle key={article.slug} article={article} imageLarge />
        ))}
      </div>
    </Section>
  );
}
