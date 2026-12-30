import Link from "next/link";
import { insecables } from "@/lib/typographie";
import { tailles } from "@/lib/tailles";
import type { ResumeArticle } from "@/types/contenus";
import styles from "./LigneArticle.module.css";
import { Photo } from "./Photo";

type Props = {
  article: ResumeArticle;
  /** Niveau du titre : h2 quand la liste suit directement le titre de la page */
  titre?: "h2" | "h3";
};

/** Un article dans une liste : photo, titre et date. */
export function LigneArticle({ article, titre: Titre = "h3" }: Props) {
  return (
    <Link className={styles.article} href={`/blog/${article.slug}`}>
      <Photo image={article.image} voisin={article.titre} ratio={1.5} sizes={tailles(260, "(max-width: 800px) 110px")} />
      <Titre className={styles.titre}>{insecables(article.titre)}</Titre>
      {article.date && <span className={styles.date}>{article.date}</span>}
    </Link>
  );
}
