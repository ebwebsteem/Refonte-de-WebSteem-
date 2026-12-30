import Link from "next/link";
import { Fleche } from "./Fleche";
import styles from "./GrandeListe.module.css";
import plaque from "./plaque.module.css";

type Props = { lignes: { nom: string; precision: string; href: string }[] };

/** Noms de services en grand : au survol, l'aplat bleu glisse derrière le nom. */
export function GrandeListe({ lignes }: Props) {
  return (
    <ul>
      {lignes.map(({ nom, precision, href }) => (
        <li key={href} className={styles.ligne}>
          <Link className={`${plaque.plaque} ${plaque.auSurvol} ${styles.nom}`} href={href}>
            <Fleche />
            <strong>{nom}</strong>
          </Link>
          {precision && <span>{precision}</span>}
        </li>
      ))}
    </ul>
  );
}
