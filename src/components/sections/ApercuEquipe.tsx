import type { Membre } from "@/content/equipe";
import type { LienTexte } from "@/content/types";
import { Lien } from "../ui/Lien";
import { ListeGens } from "../ui/ListeGens";
import { Section } from "../ui/Section";
import { TeteSection } from "../ui/TeteSection";
import styles from "./ApercuEquipe.module.css";

type Props = {
  titre: string;
  groupes: { nom: string; gens: Membre[]; colonnes: "quatre" | "huit" }[];
  lien: LienTexte;
};

/** L'équipe de l'agence, puis ses partenaires en plus petit. */
export function ApercuEquipe({ titre, groupes, lien }: Props) {
  return (
    <Section>
      <TeteSection titre={titre} largeur={13} angle={135} />
      {groupes.map(({ nom, gens, colonnes }) => (
        <div key={nom} className={styles.groupe}>
          <h3>{nom}</h3>
          <ListeGens gens={gens} colonnes={colonnes} />
        </div>
      ))}
      <p className={styles.suite}>
        <Lien href={lien.href}>{lien.texte}</Lien>
      </p>
    </Section>
  );
}
