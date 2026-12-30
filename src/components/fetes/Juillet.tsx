import type { PropsDecor } from "./Decor";
import { Bulles, Fanions, Monts, Patrouille } from "./dessins";
import { Element } from "./elements";
import styles from "./fetes.module.css";
import { ToileFete } from "./ToileFete";

export default function Juillet({ place }: PropsDecor) {
  switch (place) {
    case "ciel":
      return (
        <Element className={styles.ciel}>
          <Element className={styles.feu}>
            <ToileFete genre="feu" />
          </Element>
          <Element className={styles.patrouille}>
            <Patrouille />
          </Element>
        </Element>
      );
    case "sol":
      return (
        <Element className={styles.sol}>
          <Element className={`${styles.monts} ${styles.nuit}`}>
            <Monts loin="#1c2a72" pres="#141f5a" />
          </Element>
          <Element className={styles.bulles}>
            <Bulles />
          </Element>
        </Element>
      );
    case "fin":
      return (
        <Element className={styles.fin}>
          <Element className={styles.fanions}>
            <Fanions />
          </Element>
          <ToileFete genre="feu" devant />
        </Element>
      );
    case "paroles":
      return (
        <Element className={`${styles.fanions} ${styles.haut}`}>
          <Fanions />
        </Element>
      );
    case "titre":
      return (
        <Element className={styles.titre}>
          <Element className={styles.fanions}>
            <Fanions />
          </Element>
        </Element>
      );
    case "traine":
      return (
        <g>
          <path fill="#5f8dff" d="M78 98 66 88-190 366-184 374z" />
          <path fill="#fffff8" stroke="#cfd3e2" strokeWidth="2" d="M92 112 78 98-184 374-176 382z" />
          <path fill="#fe471f" d="M88 126 92 112-176 382-168 388z" />
        </g>
      );
    default:
      return null;
  }
}
