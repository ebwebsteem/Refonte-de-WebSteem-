import { insecables } from "@/lib/typographie";
import type { Fait } from "@/types/contenus";
import { Colonnes } from "../ui/Colonnes";
import { Faits } from "../ui/Faits";
import { Section } from "../ui/Section";
import texteCommun from "../ui/texte.module.css";
import styles from "./PresentationProjet.module.css";

type Props = {
  titre: string;
  intro: string;
  /** Mention affichée tant que le récit du projet n'est pas fourni */
  manque?: string;
  faits: Fait[];
};

/** Titre et résumé du projet, avec sa fiche à droite. */
export function PresentationProjet({ titre, intro, manque, faits }: Props) {
  return (
    <Section>
      <Colonnes parts="faits">
        <div>
          <h1>{titre}</h1>
          {intro && <p className={`${texteCommun.intro} ${styles.intro}`}>{insecables(intro)}</p>}
          {manque && <p className={`${texteCommun.aFournir} ${styles.manque}`}>{manque}</p>}
        </div>
        {faits.length > 0 && <Faits faits={faits} />}
      </Colonnes>
    </Section>
  );
}
