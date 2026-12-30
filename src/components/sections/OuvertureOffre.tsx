import type { LienTexte } from "@/types/contenus";
import { BoutonLien } from "../ui/Bouton";
import { Colonnes } from "../ui/Colonnes";
import { LienExterne } from "../ui/LienExterne";
import { Section } from "../ui/Section";
import texteCommun from "../ui/texte.module.css";
import styles from "./OuvertureOffre.module.css";

type Props = {
  titre: string;
  intro: string;
  bouton: LienTexte | null;
  /** Site de l'offre, à côté du bouton */
  site: LienTexte | null;
};

/** Haut d'une page offre, sur fond bleu. */
export function OuvertureOffre({ titre, intro, bouton, site }: Props) {
  return (
    <Section ton="bleu">
      <Colonnes parts="moitie" enBas>
        <h1 className={styles.titre}>{titre}</h1>
        <div>
          {intro && <p className={`${texteCommun.intro} ${styles.intro}`}>{intro}</p>}
          <p className={`${texteCommun.gestes} ${styles.gestes}`}>
            {bouton && <BoutonLien href={bouton.href}>{bouton.texte}</BoutonLien>}
            {site && <LienExterne {...site} />}
          </p>
        </div>
      </Colonnes>
    </Section>
  );
}
