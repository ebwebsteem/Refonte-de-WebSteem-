import type { Membre } from "@/content/equipe";
import type { LienTexte } from "@/content/types";
import { tailles } from "@/lib/tailles";
import { visuelLocal } from "@/lib/visuels";
import { Colonnes } from "../ui/Colonnes";
import { Lien } from "../ui/Lien";
import lienCommun from "../ui/Lien.module.css";
import { Photo } from "../ui/Photo";
import { Section } from "../ui/Section";
import texteCommun from "../ui/texte.module.css";
import { BoutonFilm } from "../video/BoutonFilm";
import styles from "./Portrait.module.css";

type Props = {
  personne: Membre;
  texte: string;
  note: string;
  /** Texte du bouton qui ouvre la vidéo */
  film: string;
  lien: LienTexte;
};

/** Présentation d'une personne, avec sa photo en grand. */
export function Portrait({ personne, texte, note, film, lien }: Props) {
  return (
    <Section ton="brume">
      <Colonnes>
        <Photo image={visuelLocal(personne.photo, personne.nom)} ratio={1} sizes={tailles(460, "(max-width: 900px) 90vw")} />
        <div>
          <h2>{personne.nom}</h2>
          <p className={styles.role}>{personne.role}</p>
          <p className={`${texteCommun.intro} ${styles.texte}`}>{texte}</p>
          <p className={`${texteCommun.note} ${styles.note}`}>{note}</p>
          <div className={styles.suite}>
            <BoutonFilm className={lienCommun.lien}>{film}</BoutonFilm>
            <Lien href={lien.href}>{lien.texte}</Lien>
          </div>
        </div>
      </Colonnes>
    </Section>
  );
}
