import type { PropsDecor } from "./Decor";
import { Monts, Sapin } from "./dessins";
import { Element, Objet, Pose } from "./elements";
import styles from "./fetes.module.css";
import { NeigePosee } from "./NeigePosee";
import { ToileFete } from "./ToileFete";

/** Flocons qui suivent la flèche guide : place et rayon. */
const FLOCONS = [
  [40, 150, 11],
  [2, 176, 7],
  [18, 214, 9],
  [-34, 226, 6],
  [-20, 268, 8],
  [-62, 290, 5],
];

export default function Noel({ place }: PropsDecor) {
  switch (place) {
    case "sol":
      return (
        <Element className={styles.sol}>
          <Element className={styles.monts}>
            <Monts loin="#7486c6" pres="#5a6cb2" neige />
          </Element>
          <Objet x={0.86} haut={112}>
            <Sapin />
          </Objet>
          <Objet x={0.985} haut={150}>
            <Sapin />
          </Objet>
          <Objet x={0.925} haut={206}>
            <Sapin decore />
          </Objet>
          <Objet x={0.8} haut={62}>
            <Sapin />
          </Objet>
          <Objet x={0.035} haut={62}>
            <Sapin />
          </Objet>
          <Objet x={0.075} haut={44}>
            <Sapin />
          </Objet>
        </Element>
      );
    case "devant":
      return (
        <Element className={`${styles.sol} ${styles.avant}`}>
          <NeigePosee sur="crete" />
        </Element>
      );
    case "neige":
      return <ToileFete genre="neige" devant />;
    case "fin":
      return (
        <Element className={styles.fin}>
          <Pose haut="min(34vh, 18.75rem)" style={{ right: "7%" }}>
            <Sapin decore />
          </Pose>
          <Pose haut="min(22vh, 11.875rem)" style={{ right: "19%" }}>
            <Sapin />
          </Pose>
          <Pose haut="min(16vh, 8.75rem)" style={{ right: "1.5%" }}>
            <Sapin />
          </Pose>
          <ToileFete genre="neige" devant />
        </Element>
      );
    case "titre":
      return (
        <Element className={styles.titre}>
          <Pose haut="4.25rem">
            <Sapin decore />
          </Pose>
          <Pose haut="2.75rem" style={{ marginRight: "2.875rem" }}>
            <Sapin />
          </Pose>
        </Element>
      );
    case "pied":
      return <NeigePosee sur="pied" />;
    case "traine":
      return (
        <g stroke="#9bb4e6" strokeLinecap="round">
          {FLOCONS.map(([x, y, r]) => (
            <path
              key={y}
              transform={`translate(${x} ${y})`}
              strokeWidth={r * 0.42}
              d={`M0 ${-r}V${r}M${-r * 0.87} ${-r / 2} ${r * 0.87} ${r / 2}M${-r * 0.87} ${r / 2} ${r * 0.87} ${-r / 2}`}
            />
          ))}
        </g>
      );
    default:
      return null;
  }
}
