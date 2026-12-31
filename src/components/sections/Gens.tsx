import type { Membre } from "@/types/contenus";
import { ListeGens } from "../ui/ListeGens";
import { Section } from "../ui/Section";
import texteCommun from "../ui/texte.module.css";

type Props = {
  titre: string;
  gens: Membre[];
  colonnes?: "quatre" | "trois";
  ton?: "brume";
  colle?: boolean;
  /** Chaque carte mène au profil LinkedIn de la personne */
  profils?: boolean;
};

/** Un titre et des portraits. */
export function Gens({ titre, gens, colonnes, ton, colle, profils }: Props) {
  if (gens.length === 0) return null;
  return (
    <Section ton={ton} colle={colle}>
      {titre && <h2 className={texteCommun.titreListe}>{titre}</h2>}
      <ListeGens gens={gens} colonnes={colonnes} profils={profils} />
    </Section>
  );
}
