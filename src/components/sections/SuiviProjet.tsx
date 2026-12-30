import type { Avis } from "@/content/avis";
import { Colonnes } from "../ui/Colonnes";
import { Section } from "../ui/Section";
import { Temoignage } from "../ui/Temoignage";
import texteCommun from "../ui/texte.module.css";
import styles from "./SuiviProjet.module.css";

type Props = { titre: string; texte: string; points: string[]; avis?: Avis };

/** Ce qui a été fait au fil du temps, puis l'avis du client. */
export function SuiviProjet({ titre, texte, points, avis }: Props) {
  return (
    <Section>
      <Colonnes>
        <div>
          <h2>{titre}</h2>
          <p className={`${texteCommun.intro} ${styles.texte}`}>{texte}</p>
        </div>
        <ul className={styles.points}>
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </Colonnes>
      {avis && (
        <div className={styles.avis}>
          <Temoignage avis={avis} sansLien />
        </div>
      )}
    </Section>
  );
}
