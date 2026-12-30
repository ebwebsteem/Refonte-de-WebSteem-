import Link from "next/link";
import { insecables } from "@/lib/typographie";
import { tailles } from "@/lib/tailles";
import type { ResumeArticle, Visuel } from "@/types/contenus";
import styles from "./LigneArticle.module.css";
import { Photo } from "./Photo";

type Props = {
  article: ResumeArticle;
  /** Niveau du titre : h2 quand la liste suit directement le titre de la page */
  titre?: "h2" | "h3";
  /** Une image large n'est pas coupée sur les côtés : elle est seulement moins haute */
  imageLarge?: boolean;
};

/** Proportions de la photo : 3/2, et jusqu'à 16/9 pour une image large. */
function ratio({ largeur = 3, hauteur = 2 }: Visuel): number {
  return Math.min(Math.max(largeur / hauteur, 1.5), 1.78);
}

/** Un article dans une liste : photo, titre et date. */
export function LigneArticle({ article, titre: Titre = "h3", imageLarge }: Props) {
  return (
    <Link className={styles.article} href={`/blog/${article.slug}`}>
      <Photo
        image={article.image}
        voisin={article.titre}
        ratio={imageLarge && article.image ? ratio(article.image) : 1.5}
        sizes={tailles(260, "(max-width: 800px) 110px")}
      />
      <Titre className={styles.titre}>{insecables(article.titre)}</Titre>
      {article.date && <span className={styles.date}>{article.date}</span>}
    </Link>
  );
}
