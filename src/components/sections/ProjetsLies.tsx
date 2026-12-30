import type { Projet } from "@/content/projets";
import { CarteProjet } from "../ui/CarteProjet";
import { Section } from "../ui/Section";
import texteCommun from "../ui/texte.module.css";
import styles from "./ProjetsLies.module.css";

type Props = { titre?: string; projets: Projet[]; ton?: "brume" };

/** Trois projets en rapport avec la page. */
export function ProjetsLies({ titre, projets, ton }: Props) {
  return (
    <Section ton={ton}>
      {titre && <h2 className={texteCommun.titreListe}>{titre}</h2>}
      <div className={styles.projets}>
        {projets.map((projet) => (
          <CarteProjet key={projet.id} projet={projet} ratio={1} sizes="(max-width: 800px) 45vw, 410px" />
        ))}
      </div>
    </Section>
  );
}
