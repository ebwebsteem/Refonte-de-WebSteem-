import { Colonnes } from "../ui/Colonnes";
import { Section } from "../ui/Section";
import texteCommun from "../ui/texte.module.css";
import styles from "./Appel.module.css";

type Props = {
  ton: "brume" | "bleu";
  titre: string;
  texte: string;
  /** Trait fin au-dessus, quand la section d'avant a le même fond */
  filet?: boolean;
  /** Lien ou boutons placés sous le texte */
  children: React.ReactNode;
};

/** Un titre à gauche, un court texte et une action à droite. */
export function Appel({ ton, titre, texte, filet, children }: Props) {
  return (
    <Section ton={ton} className={filet ? styles.filet : undefined}>
      <Colonnes parts="moitie">
        <h2>{titre}</h2>
        <div className={styles.suite}>
          <p className={texteCommun.intro}>{texte}</p>
          {children}
        </div>
      </Colonnes>
    </Section>
  );
}
