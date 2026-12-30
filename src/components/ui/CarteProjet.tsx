import Link from "next/link";
import { Fragment } from "react";
import type { Projet } from "@/content/projets";
import styles from "./CarteProjet.module.css";
import { Fleche } from "./Fleche";
import { Photo } from "./Photo";

type Props = {
  projet: Projet;
  /** Proportions de la photo ; par défaut, celles du projet */
  ratio?: number;
  sizes: string;
};

/** Photo d'un projet : au survol, un voile bleu montre son nom et les prestations. */
export function CarteProjet({ projet, ratio, sizes }: Props) {
  return (
    <Link className={styles.carte} href={`/portfolio/${projet.id}`}>
      <Photo src={projet.image} alt="" ratio={ratio ?? projet.ratio} fondu={projet.fondu} sizes={sizes}>
        <i className={styles.voile} aria-hidden="true">
          <Fleche />
          <strong>{projet.nom}</strong>
          <small>
            {projet.categories.map((categorie, i) => (
              <Fragment key={categorie}>
                {i > 0 && ", "}
                <em>{categorie}</em>
              </Fragment>
            ))}
          </small>
        </i>
      </Photo>
      <b>{projet.nom}</b>
      <span>{projet.fait}</span>
    </Link>
  );
}
