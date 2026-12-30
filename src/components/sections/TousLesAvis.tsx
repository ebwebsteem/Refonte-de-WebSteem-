import type { Avis } from "@/content/avis";
import { Section } from "../ui/Section";
import { Temoignage } from "../ui/Temoignage";
import texteCommun from "../ui/texte.module.css";
import styles from "./TousLesAvis.module.css";

/** Tous les avis de clients, sur deux colonnes. */
export function TousLesAvis({ titre, avis }: { titre: string; avis: Avis[] }) {
  return (
    <Section>
      <h2 className={texteCommun.titreListe}>{titre}</h2>
      <div className={styles.colonnes}>
        {avis.map((a) => (
          <Temoignage key={a.nom} className={styles.avis} avis={a} />
        ))}
      </div>
    </Section>
  );
}
