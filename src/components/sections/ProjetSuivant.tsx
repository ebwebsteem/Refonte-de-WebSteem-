import Link from "next/link";
import type { Projet } from "@/content/projets";
import { TexteLien } from "../ui/Lien";
import { Photo } from "../ui/Photo";
import { Section } from "../ui/Section";
import texteCommun from "../ui/texte.module.css";
import styles from "./ProjetSuivant.module.css";

type Props = { surtitre: string; action: string; projet: Projet };

/** Fin d'une page projet : le suivant de la liste. */
export function ProjetSuivant({ surtitre, action, projet }: Props) {
  return (
    <Section ton="brume">
      <Link className={styles.suivant} href={`/portfolio/${projet.id}`}>
        <div>
          <p className={texteCommun.note}>{surtitre}</p>
          <h2>{projet.nom}</h2>
          <TexteLien>{action}</TexteLien>
        </div>
        <Photo src={projet.image} alt="" ratio={1.78} fondu={projet.fondu} sizes="(max-width: 1440px) 45vw, 630px" />
      </Link>
    </Section>
  );
}
