import Link from "next/link";
import type { Point } from "@/content/types";
import { Fleche } from "./Fleche";
import styles from "./Lignes.module.css";

/** Liste de points : un titre à gauche, sa précision à droite. */
export function Lignes({ points }: { points: Point[] }) {
  return (
    <ul className={styles.lignes}>
      {points.map(({ titre, texte }) => (
        <li key={titre} className={styles.ligne}>
          <strong>{titre}</strong>
          <span>{texte}</span>
        </li>
      ))}
    </ul>
  );
}

/** La même liste, dont chaque ligne mène à une page. */
export function LignesLiens({ liens }: { liens: (Point & { href: string })[] }) {
  return (
    <ul className={styles.lignes}>
      {liens.map(({ titre, texte, href }) => (
        <li key={href}>
          <Link className={styles.lien} href={href}>
            <strong>{titre}</strong>
            <span>{texte}</span>
            <Fleche />
          </Link>
        </li>
      ))}
    </ul>
  );
}
