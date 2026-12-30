import Link from "next/link";
import type { ResumeProjet } from "@/types/contenus";
import { TexteLien } from "../ui/Lien";
import { PhotoProjet, VERS_PROJET } from "../ui/PhotoProjet";
import { Section } from "../ui/Section";
import texteCommun from "../ui/texte.module.css";
import styles from "./ProjetSuivant.module.css";

type Props = { surtitre: string; action: string; projet: ResumeProjet };

/** Fin d'une page projet : le suivant de la liste. */
export function ProjetSuivant({ surtitre, action, projet }: Props) {
  return (
    <Section ton="brume">
      <Link className={styles.suivant} href={`/portfolio/${projet.id}`} transitionTypes={VERS_PROJET}>
        <div>
          <p className={texteCommun.note}>{surtitre}</p>
          <h2>{projet.nom}</h2>
          <TexteLien>{action}</TexteLien>
        </div>
        <PhotoProjet projet={projet} voisin={projet.nom} ratio={1.78} sizes="(max-width: 560px) 90vw, 45vw" />
      </Link>
    </Section>
  );
}
