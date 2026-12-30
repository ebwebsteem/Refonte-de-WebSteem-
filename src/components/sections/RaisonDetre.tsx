import { Section } from "../ui/Section";
import styles from "./RaisonDetre.module.css";

/** Une phrase forte en grand, sur fond bleu. */
export function RaisonDetre({ surtitre, texte }: { surtitre: string; texte: string }) {
  if (!texte) return null;
  return (
    <Section ton="bleu">
      {surtitre && <p className={styles.surtitre}>{surtitre}</p>}
      <h2>{texte}</h2>
    </Section>
  );
}
