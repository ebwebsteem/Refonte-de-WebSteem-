import type { Membre } from "@/content/equipe";
import { ListeGens } from "../ui/ListeGens";
import { Section } from "../ui/Section";
import texteCommun from "../ui/texte.module.css";

type Props = {
  titre: string;
  gens: Membre[];
  colonnes?: "quatre" | "trois";
  ton?: "brume";
  colle?: boolean;
};

/** Un titre et des portraits. */
export function Gens({ titre, gens, colonnes, ton, colle }: Props) {
  return (
    <Section ton={ton} colle={colle}>
      <h2 className={texteCommun.titreListe}>{titre}</h2>
      <ListeGens gens={gens} colonnes={colonnes} />
    </Section>
  );
}
