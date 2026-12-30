import type { Point } from "@/content/types";
import { Colonnes } from "../ui/Colonnes";
import { Lignes } from "../ui/Lignes";
import { Section } from "../ui/Section";

type Props = { titre: string; points: Point[] };

/** Un titre à gauche et la liste détaillée à droite. */
export function ListePoints({ titre, points }: Props) {
  return (
    <Section colle>
      <Colonnes>
        <h2>{titre}</h2>
        <Lignes points={points} />
      </Colonnes>
    </Section>
  );
}
