import Link from "next/link";
import type { pageArticle } from "@/content/pages/blog";
import type { Partie } from "@/lib/ancres";
import { insecables } from "@/lib/typographie";
import type { LienTexte, ResumeArticle } from "@/types/contenus";
import { Sommaire } from "../ui/Sommaire";
import styles from "./MargeArticle.module.css";

type Props = {
  categories: (LienTexte & { actif: boolean })[];
  recents: ResumeArticle[];
  sommaire: Partie[];
  textes: typeof pageArticle;
};

/** Colonne de droite d'un article. Le sommaire reste visible pendant la lecture ; il disparaît sur téléphone. */
export function MargeArticle({ categories, recents, sommaire, textes }: Props) {
  return (
    <aside className={styles.marge}>
      {categories.length > 0 && (
        <nav aria-label={textes.categories}>
          <b>{textes.categories}</b>
          <ul>
            {categories.map(({ texte, href, actif }) => (
              <li key={href}>
                <Link href={href} aria-current={actif || undefined}>
                  {texte}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {recents.length > 0 && (
        <nav aria-label={textes.recents}>
          <b>{textes.recents}</b>
          <ul>
            {recents.map(({ slug, titre }) => (
              <li key={slug}>
                <Link href={`/blog/${slug}`}>{insecables(titre)}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {sommaire.length > 0 && (
        <div className={styles.suivi}>
          <nav className={styles.sommaire} aria-label={textes.sommaire}>
            <b>{textes.sommaire}</b>
            <Sommaire parties={sommaire} />
          </nav>
        </div>
      )}
    </aside>
  );
}
