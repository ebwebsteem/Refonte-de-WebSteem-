import type { Avis } from "@/types/contenus";
import { insecables } from "@/lib/typographie";
import { Colonnes } from "../ui/Colonnes";
import { Section } from "../ui/Section";
import { Temoignage } from "../ui/Temoignage";
import texteCommun from "../ui/texte.module.css";
import styles from "./SuiviProjet.module.css";

type Props = {
  titre: string;
  texte: string;
  points: string[];
  avis?: Avis;
  /** Sans marge en haut, quand rien ne sépare ce bloc de la présentation */
  colle?: boolean;
};

/** Ce qui a été fait au fil du temps, puis l'avis du client. */
export function SuiviProjet({ titre, texte, points, avis, colle }: Props) {
  return (
    <Section colle={colle}>
      <Colonnes>
        <div>
          {titre && <h2>{titre}</h2>}
          {texte && <p className={`${texteCommun.intro} ${styles.texte}`}>{insecables(texte)}</p>}
        </div>
        {points.length > 0 && (
          <ul className={styles.points}>
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
      </Colonnes>
      {avis && (
        <div className={styles.avis}>
          <Temoignage avis={avis} sansLien />
        </div>
      )}
    </Section>
  );
}
