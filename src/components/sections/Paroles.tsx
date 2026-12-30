import type { Avis } from "@/content/avis";
import type { LienTexte } from "@/content/types";
import { tailles } from "@/lib/tailles";
import type { Visuel } from "@/types/contenus";
import { Decor } from "../fetes/Decor";
import { Lien } from "../ui/Lien";
import { Photo } from "../ui/Photo";
import { Section } from "../ui/Section";
import { Temoignage } from "../ui/Temoignage";
import { TeteSection } from "../ui/TeteSection";
import styles from "./Paroles.module.css";

type Props = {
  titre: string;
  /** Photo posée au-dessus du premier avis */
  photo: Visuel;
  avis: Avis[];
  lien: LienTexte;
};

/** Avis de clients : le premier avec sa photo, les suivants à côté. */
export function Paroles({ titre, photo, avis: [premier, ...suivants], lien }: Props) {
  return (
    <Section ton="peche" className={styles.paroles}>
      <Decor place="paroles" />
      <TeteSection titre={titre} largeur={11} angle={135}>
        <Decor place="oeuf" rang={3} />
      </TeteSection>
      <div className={styles.colonnes}>
        <div className={styles.premier}>
          <Photo className={styles.photo} image={photo} ratio={1.32} sizes={tailles(490, "(max-width: 900px) 90vw")} />
          <Temoignage avis={premier} />
        </div>
        <div className={styles.suivants}>
          {suivants.map((avis) => (
            <Temoignage key={avis.nom} avis={avis} />
          ))}
          <p>
            <Lien href={lien.href}>{lien.texte}</Lien>
          </p>
        </div>
      </div>
    </Section>
  );
}
