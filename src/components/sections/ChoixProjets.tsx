import { tailles } from "@/lib/tailles";
import type { LienTexte, ResumeProjet } from "@/types/contenus";
import { Decor } from "../fetes/Decor";
import { BoutonLien } from "../ui/Bouton";
import { CarteProjet } from "../ui/CarteProjet";
import { Section } from "../ui/Section";
import { TeteSection } from "../ui/TeteSection";
import styles from "./ChoixProjets.module.css";

type Props = {
  titre: string;
  /** Quatre projets : les deux premiers sont montrés en grand */
  choix: ResumeProjet[];
  action: LienTexte | null;
};

/** Proportions des photos, dans l'ordre : grande, large, puis deux petites. */
const RATIOS = [0.84, 1.55, 0.75, 0.75];

/** Quelques projets de l'agence. */
export function ChoixProjets({ titre, choix, action }: Props) {
  if (choix.length === 0) return null;
  return (
    <Section ton="brume">
      <TeteSection titre={titre} largeur={14} angle={90} />
      <div className={styles.choix}>
        {choix.slice(0, RATIOS.length).map((projet, rang) => (
          <CarteProjet
            key={projet.id}
            projet={projet}
            ratio={RATIOS[rang]}
            sizes={rang < 2 ? tailles(630, "(max-width: 800px) 90vw") : tailles(310, "(max-width: 800px) 45vw")}
          />
        ))}
        <Decor place="oeuf" rang={1} />
      </div>
      {action && (
        <p className={styles.suite}>
          <BoutonLien href={action.href}>{action.texte}</BoutonLien>
        </p>
      )}
    </Section>
  );
}
