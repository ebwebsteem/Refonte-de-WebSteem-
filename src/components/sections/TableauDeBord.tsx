import type { pageEspaceClient } from "@/content/pages/espace-client";
import { Demandes } from "../formulaires/Demandes";
import { Colonnes } from "../ui/Colonnes";
import { Faits } from "../ui/Faits";
import { Lien } from "../ui/Lien";
import { Section } from "../ui/Section";
import styles from "./TableauDeBord.module.css";

type Props = Pick<typeof pageEspaceClient, "etat" | "demandes">;

/** Espace client : l'état du site à gauche, les demandes à droite. */
export function TableauDeBord({ etat, demandes }: Props) {
  return (
    <Section ton="brume">
      <Colonnes parts="moitie">
        <div className={styles.bloc}>
          <h2>{etat.titre}</h2>
          <Faits faits={etat.faits} />
          <Lien className={styles.lien} href={etat.lien.href}>
            {etat.lien.texte}
          </Lien>
        </div>
        <div className={styles.bloc}>
          <h2>{demandes.titre}</h2>
          <Demandes liste={demandes.liste} />
        </div>
      </Colonnes>
    </Section>
  );
}
