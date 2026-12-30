import { CACHETTES, OeufCache, Panier } from "./Chasse";
import type { PropsDecor } from "./Decor";
import { Herbe, Lapin, OeufPeint } from "./dessins";
import { Element, Objet, Pose } from "./elements";
import styles from "./fetes.module.css";

/** Petits œufs qui suivent la flèche guide : couleur, place et rayon. */
const SUITE: [couleur: string, x: number, y: number, r: number][] = [
  ["#ffb98c", 34, 152, 12],
  ["#9bd0f8", -4, 192, 10],
  ["#ff8442", -30, 238, 8],
  ["#25358a", -66, 268, 7],
];

/** Touffes d'herbe sur la crête : place, hauteur et partie cachée. */
const HERBES = [
  [0.925, 40, 12],
  [0.99, 48, 12],
  [0.775, 30, 10],
  [0.4, 28, 8],
  [0.075, 24, 8],
];

export default function Paques(props: PropsDecor) {
  switch (props.place) {
    case "sol":
      return (
        <Element className={styles.sol}>
          <Objet x={0.885} haut={170} enfonce={44} className={styles.lapin}>
            <Lapin />
          </Objet>
        </Element>
      );
    case "devant":
      return (
        <Element className={`${styles.sol} ${styles.avant}`}>
          <Objet x={0.965} haut={88} enfonce={16} className={styles.incline}>
            <OeufPeint fond="#9bd0f8" couleur="#25358a" motif="vagues" />
          </Objet>
          <Objet x={0.8} haut={62} enfonce={14} className={styles.autre}>
            <OeufPeint fond="#fffff8" couleur="#ff8442" motif="bandes" />
          </Objet>
          <Objet x={0.745} haut={46} enfonce={12} className={styles.incline}>
            <OeufPeint fond="#25358a" couleur="#ffd2b5" motif="semis" />
          </Objet>
          <Objet x={0.42} haut={50} enfonce={12} className={styles.autre}>
            <OeufPeint fond="#ffd2b5" couleur="#fe471f" motif="fleche" />
          </Objet>
          <Objet x={0.05} haut={42} className={styles.incline}>
            <OeufPeint fond="#9bd0f8" couleur="#fffff8" motif="bandes" />
          </Objet>
          {HERBES.map(([x, haut, enfonce]) => (
            <Objet key={x} x={x} haut={haut} enfonce={enfonce}>
              <Herbe />
            </Objet>
          ))}
        </Element>
      );
    case "fin":
      return (
        <Element className={styles.fin}>
          <Pose haut="min(26vh, 14.375rem)" style={{ right: "8%", rotate: "9deg" }}>
            <OeufPeint fond="#ff8442" couleur="#fffff8" motif="vagues" />
          </Pose>
          <Pose haut="min(17vh, 9.375rem)" style={{ right: "22%", rotate: "-12deg" }}>
            <OeufPeint fond="#9bd0f8" couleur="#25358a" motif="semis" />
          </Pose>
        </Element>
      );
    case "titre":
      return (
        <Element className={styles.titre}>
          <Pose haut="3.25rem" style={{ rotate: "8deg" }}>
            <OeufPeint fond="#ff8442" couleur="#fffff8" motif="bandes" />
          </Pose>
          <Pose haut="2.5rem" style={{ marginRight: "3.5rem", rotate: "-10deg" }}>
            <OeufPeint fond="#9bd0f8" couleur="#25358a" motif="fleche" />
          </Pose>
        </Element>
      );
    case "traine":
      return (
        <g>
          {SUITE.map(([couleur, x, y, r]) => (
            <ellipse key={y} cx={x} cy={y} rx={r} ry={r * 1.3} fill={couleur} transform={`rotate(45 ${x} ${y})`} />
          ))}
        </g>
      );
    case "oeuf":
      return props.rang < CACHETTES.length ? <OeufCache rang={props.rang} /> : null;
    case "panier":
      return <Panier />;
    default:
      return null;
  }
}
