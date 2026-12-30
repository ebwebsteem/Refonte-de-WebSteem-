import type { LienTexte } from "@/content/types";
import { BoutonLien } from "../ui/Bouton";
import { Colonnes } from "../ui/Colonnes";
import { Section } from "../ui/Section";
import texteCommun from "../ui/texte.module.css";
import styles from "./OuvertureOffre.module.css";

type Props = { titre: string; intro: string; prix?: string; bouton: LienTexte };

/** Haut d'une page offre, sur fond bleu. */
export function OuvertureOffre({ titre, intro, prix, bouton }: Props) {
  return (
    <Section ton="bleu">
      <Colonnes parts="moitie" enBas>
        <h1 className={styles.titre}>{titre}</h1>
        <div>
          <p className={`${texteCommun.intro} ${styles.intro}`}>{intro}</p>
          {prix && <p className={styles.prix}>{prix}</p>}
          <p className={styles.geste}>
            <BoutonLien href={bouton.href}>{bouton.texte}</BoutonLien>
          </p>
        </div>
      </Colonnes>
    </Section>
  );
}
