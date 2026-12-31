import type { Projet } from "@/content/projets";
import type { LienTexte } from "@/content/types";
import { tailles } from "@/lib/tailles";
import { Decor } from "../fetes/Decor";
import { BoutonLien } from "../ui/Bouton";
import { CarteProjet } from "../ui/CarteProjet";
import { Section } from "../ui/Section";
import { TeteSection } from "../ui/TeteSection";
import styles from "./ChoixProjets.module.css";

type Props = {
  titre: string;
  /** Quatre projets : les deux premiers sont montrés en grand */
  choix: { projet: Projet; ratio: number }[];
  action: LienTexte;
};

/** Quelques projets de l'agence. */
export function ChoixProjets({ titre, choix, action }: Props) {
  return (
    <Section ton="brume">
      <TeteSection titre={titre} largeur={14} angle={90} />
      <div className={styles.choix}>
        {choix.map(({ projet, ratio }, rang) => (
          <CarteProjet
            key={projet.id}
            projet={projet}
            ratio={ratio}
            sizes={rang < 2 ? tailles(630, "(max-width: 800px) 90vw") : tailles(310, "(max-width: 800px) 45vw")}
          />
        ))}
        <Decor place="oeuf" rang={1} />
      </div>
      <p className={styles.suite}>
        <BoutonLien href={action.href}>{action.texte}</BoutonLien>
      </p>
    </Section>
  );
}
