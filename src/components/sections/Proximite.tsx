import { Colonnes } from "../ui/Colonnes";
import { GrandeListe } from "../ui/GrandeListe";
import { Section } from "../ui/Section";
import texteCommun from "../ui/texte.module.css";
import styles from "./Proximite.module.css";

type Props = {
  titre: string;
  /** Entre crochets : contenu encore à fournir */
  texte: string;
  services: React.ComponentProps<typeof GrandeListe>["lignes"];
};

/** Un mot sur la ville, à côté de la liste de tous les services. */
export function Proximite({ titre, texte, services }: Props) {
  const genre = texte.startsWith("[") ? texteCommun.aFournir : texteCommun.intro;
  return (
    <Section colle>
      <Colonnes>
        <div>
          <h2>{titre}</h2>
          <p className={`${genre} ${styles.texte}`}>{texte}</p>
        </div>
        <GrandeListe lignes={services} />
      </Colonnes>
    </Section>
  );
}
