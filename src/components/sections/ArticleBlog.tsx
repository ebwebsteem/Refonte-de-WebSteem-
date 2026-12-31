import Link from "next/link";
import type { pageArticle } from "@/content/pages/blog";
import { tailles } from "@/lib/tailles";
import { insecables } from "@/lib/typographie";
import type { ArticleComplet, Auteur, AutourArticle, LienTexte } from "@/types/contenus";
import { LienExterne } from "../ui/LienExterne";
import { Partage } from "../ui/Partage";
import { Photo } from "../ui/Photo";
import { Section } from "../ui/Section";
import texteCommun from "../ui/texte.module.css";
import styles from "./ArticleBlog.module.css";
import { BlocsStrapi } from "./BlocsStrapi";
import { MargeArticle } from "./MargeArticle";
import texteLong from "./TexteLong.module.css";

type Props = {
  article: ArticleComplet;
  autour: AutourArticle;
  /** Du blog à la catégorie de l'article. Vide si la page du blog est fermée */
  chemin: LienTexte[];
  categories: (LienTexte & { actif: boolean })[];
  textes: typeof pageArticle;
};

/** Un article du blog : la lecture à gauche ; à droite, les catégories, les articles récents et le sommaire. */
export function ArticleBlog({ article, autour, chemin, categories, textes }: Props) {
  const { slug, titre, image, auteur, site, sommaire } = article;
  const signature = signer(article);

  return (
    <Section className={styles.section}>
      <div className={styles.grille}>
        <article>
          {chemin.length > 0 && (
            <nav className={`${texteCommun.note} ${styles.chemin}`} aria-label="Chemin de la page">
              {chemin.map(({ texte, href }, rang) => (
                <span key={href}>
                  {rang > 0 && " / "}
                  <Link href={href}>{texte}</Link>
                </span>
              ))}
            </nav>
          )}
          {image && (
            // Montrée en entier : ces images contiennent souvent du texte, qu'un recadrage couperait
            <Photo
              className={styles.image}
              image={image}
              voisin={titre}
              ratio={(image.largeur ?? 3) / (image.hauteur ?? 2)}
              sizes={tailles(890, "(max-width: 1000px) 90vw")}
              prioritaire
            />
          )}
          <h1 className={styles.titre}>{insecables(titre)}</h1>
          {signature && <p className={`${texteCommun.note} ${styles.signature}`}>{signature}</p>}
          <div className={texteLong.texte}>
            <Texte article={article} />
            {site && (
              <p className={styles.site}>
                <LienExterne {...site} />
              </p>
            )}
          </div>
          <div className={styles.partage}>
            <Partage titre={titre} adresse={`/blog/${slug}`} textes={textes.partage} />
          </div>
          {auteur?.presentation && <Presentation auteur={auteur} />}
          <Voisins autour={autour} textes={textes} />
        </article>
        <MargeArticle categories={categories} recents={autour.recents} sommaire={sommaire} textes={textes} />
      </div>
    </Section>
  );
}

/** « 8 septembre 2026, par Emmanuel Bertrand. 11 min de lecture. », sans ce qui manque. */
function signer({ date, auteur, minutes }: ArticleComplet): string {
  const qui = [date, auteur && `${date ? "par" : "Par"} ${auteur.nom}`].filter(Boolean).join(", ");
  return [qui, minutes && `${minutes}\u00a0min de lecture`]
    .filter(Boolean)
    .map((phrase) => `${phrase}.`)
    .join(" ");
}

function Texte({ article: { texte, sommaire } }: { article: ArticleComplet }) {
  if ("blocs" in texte) return <BlocsStrapi blocs={texte.blocs} />;
  return (
    <>
      <p>{texte.chapo}</p>
      {texte.parties.map((partie, i) => [
        <h2 key={sommaire[i].id} id={sommaire[i].id} tabIndex={-1}>
          {partie.titre}
        </h2>,
        <p key={`${sommaire[i].id}-texte`}>{partie.texte}</p>,
      ])}
    </>
  );
}

function Presentation({ auteur: { nom, photo, presentation } }: { auteur: Auteur }) {
  return (
    <div className={styles.auteur}>
      {photo && <Photo className={styles.portrait} image={photo} voisin={nom} ratio={1} sizes={tailles(168)} />}
      <div>
        <h2>{nom}</h2>
        <p>{insecables(presentation)}</p>
      </div>
    </div>
  );
}

function Voisins({ autour: { precedent, suivant }, textes }: Pick<Props, "autour" | "textes">) {
  if (!precedent && !suivant) return null;
  return (
    <nav className={styles.voisins} aria-label="Autres articles">
      {precedent && (
        <Link href={`/blog/${precedent.slug}`}>
          <span className={texteCommun.note}>{textes.precedent}</span>
          <b>{insecables(precedent.titre)}</b>
        </Link>
      )}
      {suivant && (
        <Link className={styles.suivant} href={`/blog/${suivant.slug}`}>
          <span className={texteCommun.note}>{textes.suivant}</span>
          <b>{insecables(suivant.titre)}</b>
        </Link>
      )}
    </nav>
  );
}
