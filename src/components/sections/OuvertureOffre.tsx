import type { LienTexte } from "@/content/types";
import { BoutonLien } from "../ui/Bouton";
import { Colonnes } from "../ui/Colonnes";
import { LienExterne } from "../ui/LienExterne";
import { Section } from "../ui/Section";
import texteCommun from "../ui/texte.module.css";
import styles from "./OuvertureOffre.module.css";

type Props = {
  titre: string;
  intro: string;
  prix?: string;
  bouton: LienTexte;
  /** Site de l'offre, à côté du bouton */
  site?: LienTexte;
};

/** Haut d'une page offre, sur fond bleu. */
export function OuvertureOffre({ titre, intro, prix, bouton, site }: Props) {
  return (
    <Section ton="bleu">
      <Colonnes parts="moitie" enBas>
        <h1 className={styles.titre}>{titre}</h1>
        <div>
          <p className={`${texteCommun.intro} ${styles.intro}`}>{intro}</p>
          {prix && <p className={styles.prix}>{prix}</p>}
          <p className={`${texteCommun.gestes} ${styles.gestes}`}>
            <BoutonLien href={bouton.href}>{bouton.texte}</BoutonLien>
            {site && <LienExterne {...site} />}
          </p>
        </div>
      </Colonnes>
    </Section>
  );
}
