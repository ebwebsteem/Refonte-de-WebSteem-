import type { LienTexte, Membre } from "@/types/contenus";
import { Decor } from "../fetes/Decor";
import { Lien } from "../ui/Lien";
import { ListeGens } from "../ui/ListeGens";
import { Section } from "../ui/Section";
import { TeteSection } from "../ui/TeteSection";
import styles from "./ApercuEquipe.module.css";

type Props = {
  titre: string;
  groupes: { nom: string; gens: Membre[]; colonnes: "trois" | "huit" }[];
  lien: LienTexte | null;
};

/** L'équipe de l'agence, puis ses partenaires en plus petit. */
export function ApercuEquipe({ titre, groupes, lien }: Props) {
  const remplis = groupes.filter(({ gens }) => gens.length > 0);
  if (remplis.length === 0) return null;
  return (
    <Section>
      <TeteSection titre={titre} largeur={13} angle={135} />
      {remplis.map(({ nom, gens, colonnes }) => (
        <div key={colonnes} className={styles.groupe}>
          {nom && <h3>{nom}</h3>}
          <div className={styles.liste}>
            <ListeGens gens={gens} colonnes={colonnes} />
            {colonnes === "huit" && <Decor place="oeuf" rang={2} />}
          </div>
        </div>
      ))}
      {lien && (
        <p className={styles.suite}>
          <Lien href={lien.href}>{lien.texte}</Lien>
        </p>
      )}
    </Section>
  );
}
