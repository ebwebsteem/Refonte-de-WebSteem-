import { Colonnes } from "../ui/Colonnes";
import { Section } from "../ui/Section";
import styles from "./TexteLong.module.css";

type Props = {
  /** Nom de la colonne de gauche pour les lecteurs d'écran */
  nomSommaire: string;
  /** Colonne de gauche : elle reste visible pendant la lecture */
  sommaire: React.ReactNode;
  children: React.ReactNode;
};

/** Long texte et son sommaire, pour les pages légales. Un article reprend le style du texte. */
export function TexteLong({ nomSommaire, sommaire, children }: Props) {
  return (
    <Section colle>
      <Colonnes parts="sommaire">
        <nav className={styles.sommaire} aria-label={nomSommaire}>
          {sommaire}
        </nav>
        <div className={styles.texte}>{children}</div>
      </Colonnes>
    </Section>
  );
}
