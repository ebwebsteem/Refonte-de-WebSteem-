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
  /** Bouton et lien, côte à côte sous le texte */
  children: React.ReactNode;
};

/** Un titre à gauche, un court texte puis un bouton et un lien à droite. */
export function Appel({ ton, titre, texte, filet, children }: Props) {
  return (
    <Section ton={ton} className={filet ? styles.filet : undefined}>
      <Colonnes parts="moitie">
        {titre && <h2>{titre}</h2>}
        <div className={styles.suite}>
          {texte && <p className={texteCommun.intro}>{texte}</p>}
          <div className={`${texteCommun.gestes} ${styles.gestes}`}>{children}</div>
        </div>
      </Colonnes>
    </Section>
  );
}
