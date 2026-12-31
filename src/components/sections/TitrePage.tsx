import { insecables } from "@/lib/typographie";
import { Decor } from "../fetes/Decor";
import texteCommun from "../ui/texte.module.css";
import styles from "./TitrePage.module.css";

type Props = {
  titre: string;
  intro?: string;
  /** « large » : le titre tient toute la largeur. */
  variante?: "large";
};

/** Haut de page : le titre, une phrase d'introduction et le motif de relief. */
export function TitrePage({ titre, intro, variante }: Props) {
  return (
    <section className={styles.haut}>
      <div className={`${styles.contenu} ${variante ? styles[variante] : ""}`.trim()}>
        <h1>{insecables(titre)}</h1>
        {intro && <p className={texteCommun.intro}>{insecables(intro)}</p>}
      </div>
      <Decor place="titre" />
    </section>
  );
}
