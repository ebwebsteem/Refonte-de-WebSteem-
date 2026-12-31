import { Section } from "../ui/Section";
import styles from "./RaisonDetre.module.css";

/** Une phrase forte en grand, sur fond bleu. */
export function RaisonDetre({ surtitre, texte }: { surtitre: string; texte: string }) {
  return (
    <Section ton="bleu">
      <p className={styles.surtitre}>{surtitre}</p>
      <h2>{texte}</h2>
    </Section>
  );
}
