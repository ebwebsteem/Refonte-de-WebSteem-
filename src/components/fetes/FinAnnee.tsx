import { fetes } from "@/content/fetes";
import { anneeQuiCommence } from "@/lib/fetes";
import type { PropsDecor } from "./Decor";
import { Element, Objet, Pose } from "./elements";
import styles from "./fetes.module.css";
import { ToileFete } from "./ToileFete";

export default function FinAnnee({ place }: PropsDecor) {
  const annee = anneeQuiCommence(new Date());
  switch (place) {
    case "ciel":
      return (
        <Element className={styles.ciel}>
          <Element className={styles.feu}>
            <ToileFete genre="feu" />
          </Element>
        </Element>
      );
    case "sol":
      return (
        <Element className={styles.sol}>
          <Objet x={0.888} haut={82} enfonce={-9} className={styles.chiffres}>
            <span className={styles.annee}>{annee}</span>
          </Objet>
        </Element>
      );
    case "neige":
      return <ToileFete genre="confetti" devant />;
    case "fin":
      return (
        <div className={`${styles.decor} ${styles.fin}`}>
          <ToileFete genre="confetti" devant />
          <div className={`${styles.decor} ${styles.voeux}`}>
            <span className={styles.annee} role="img" aria-label={String(annee)}>
              {annee}
            </span>
            <p>{fetes.voeux}</p>
          </div>
        </div>
      );
    case "titre":
      return (
        <Element className={styles.titre}>
          <Pose haut="2.125rem" className={styles.chiffres}>
            <span className={styles.annee}>{annee}</span>
          </Pose>
        </Element>
      );
    default:
      return null;
  }
}
