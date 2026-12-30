import { tailles } from "@/lib/tailles";
import type { ResumeProjet } from "@/types/contenus";
import { CarteProjet } from "../ui/CarteProjet";
import { Section } from "../ui/Section";
import texteCommun from "../ui/texte.module.css";
import styles from "./ProjetsLies.module.css";

type Props = { titre: string; projets: ResumeProjet[] };

/** Trois projets en rapport avec la page. */
export function ProjetsLies({ titre, projets }: Props) {
  return (
    <Section>
      <h2 className={texteCommun.titreListe}>{titre}</h2>
      <div className={styles.projets}>
        {projets.map((projet) => (
          <CarteProjet key={projet.id} projet={projet} ratio={1} sizes={tailles(410, "(max-width: 800px) 45vw")} />
        ))}
      </div>
    </Section>
  );
}
