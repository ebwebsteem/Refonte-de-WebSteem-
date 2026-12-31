import type { Avis } from "@/types/contenus";
import { Section } from "../ui/Section";
import { Temoignage } from "../ui/Temoignage";
import texteCommun from "../ui/texte.module.css";
import styles from "./TousLesAvis.module.css";

/** Tous les avis de clients, sur deux colonnes. */
export function TousLesAvis({ titre, avis }: { titre: string; avis: Avis[] }) {
  if (avis.length === 0) return null;
  return (
    <Section>
      {titre && <h2 className={texteCommun.titreListe}>{titre}</h2>}
      <div className={styles.colonnes}>
        {avis.map((a) => (
          <Temoignage key={a.id} className={styles.avis} avis={a} />
        ))}
      </div>
    </Section>
  );
}
