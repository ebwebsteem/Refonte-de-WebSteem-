import type { LienTexte } from "@/content/types";
import type { ResumeArticle } from "@/lib/articles";
import { Decor } from "../fetes/Decor";
import { Lien } from "../ui/Lien";
import { LigneArticle } from "../ui/LigneArticle";
import { Section } from "../ui/Section";
import { TeteSection } from "../ui/TeteSection";
import styles from "./DerniersArticles.module.css";

type Props = { titre: string; articles: ResumeArticle[]; lien: LienTexte };

/** Derniers articles du blog. La section s'efface quand le fond passe au bleu (voir Parcours). */
export function DerniersArticles({ titre, articles, lien }: Props) {
  return (
    <Section data-avant-final="">
      <TeteSection titre={titre} angle={135}>
        <Decor place="oeuf" rang={4} />
      </TeteSection>
      <div>
        {articles.map((article) => (
          <LigneArticle key={article.slug} article={article} />
        ))}
      </div>
      <p className={styles.suite}>
        <Lien href={lien.href}>{lien.texte}</Lien>
      </p>
    </Section>
  );
}
