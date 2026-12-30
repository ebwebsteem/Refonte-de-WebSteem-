import { insecables } from "@/lib/typographie";
import { Decor } from "../fetes/Decor";
import texteCommun from "../ui/texte.module.css";
import styles from "./TitrePage.module.css";

type Props = {
  titre: string;
  intro?: string;
  /** Petite ligne au-dessus du titre : date et auteur d'un article */
  surtitre?: string;
  /** « large » : le titre tient toute la largeur. « article » : titre plus petit, car plus long. */
  variante?: "large" | "article";
};

/** Haut de page : le titre, une phrase d'introduction et le motif de relief. */
export function TitrePage({ titre, intro, surtitre, variante }: Props) {
  return (
    <section className={styles.haut}>
      <div className={`${styles.contenu} ${variante ? styles[variante] : ""}`.trim()}>
        {surtitre && <p className={texteCommun.note}>{surtitre}</p>}
        <h1>{insecables(titre)}</h1>
        {intro && <p className={texteCommun.intro}>{insecables(intro)}</p>}
      </div>
      <Decor place="titre" />
    </section>
  );
}
