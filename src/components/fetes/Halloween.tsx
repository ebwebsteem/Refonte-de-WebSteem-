import type { PropsDecor } from "./Decor";
import { AileChauve, Araignee, Chauve, Citrouille, ToileAraignee } from "./dessins";
import { Element, Objet, Pose, variables } from "./elements";
import styles from "./fetes.module.css";

/** Chauves-souris du ciel : place en %, largeur en pixels sur un écran de 1440. */
const VOL = [
  [52, 16, 64],
  [60, 10, 40],
  [96.5, 30, 52],
  [88.5, 42, 88],
  [94, 55, 46],
  [83, 12, 34],
];

export default function Halloween({ place }: PropsDecor) {
  switch (place) {
    case "ciel":
      return (
        <Element className={styles.ciel}>
          <Element className={styles.lune} />
          {VOL.map(([x, y, largeur], i) => (
            <Element
              key={i}
              className={styles.chauve}
              style={{ left: `${x}%`, top: `${y}%`, width: `${largeur / 16}rem`, ...variables({ i }) }}
            >
              <Chauve />
            </Element>
          ))}
          <Element className={styles.fil}>
            <Araignee />
          </Element>
        </Element>
      );
    case "sol":
      return (
        <Element className={styles.sol}>
          <Objet x={0.965} haut={118}>
            <Citrouille />
          </Objet>
          <Objet x={0.895} haut={74} className={styles.deuxieme}>
            <Citrouille />
          </Objet>
          <Objet x={0.395} haut={54} className={styles.troisieme}>
            <Citrouille />
          </Objet>
        </Element>
      );
    case "fin":
      return (
        <Element className={styles.fin}>
          <Element className={styles.coin}>
            <ToileAraignee />
          </Element>
          <Element className={styles.chauve} style={{ right: "30%", top: "14%", width: "7.5rem", ...variables({ i: 1 }) }}>
            <Chauve />
          </Element>
          <Element className={styles.chauve} style={{ right: "24%", top: "30%", width: "3.75rem", ...variables({ i: 3 }) }}>
            <Chauve />
          </Element>
        </Element>
      );
    case "titre":
      return (
        <Element className={styles.titre}>
          <Pose haut="3.625rem">
            <Citrouille />
          </Pose>
        </Element>
      );
    case "traine":
      return (
        <g fill="#141c3f">
          <g transform="translate(-34 194) rotate(-45) scale(0.26)">
            <AileChauve />
          </g>
          <g transform="translate(-118 248) rotate(-45) scale(0.18)">
            <AileChauve />
          </g>
        </g>
      );
    default:
      return null;
  }
}
