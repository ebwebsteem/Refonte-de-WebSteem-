import { tailles } from "@/lib/tailles";
import type { Point, Visuel } from "@/types/contenus";
import { Colonnes } from "../ui/Colonnes";
import { Lignes } from "../ui/Lignes";
import { Photo } from "../ui/Photo";
import { Section } from "../ui/Section";
import styles from "./ListePoints.module.css";

type Props = {
  titre: string;
  points: Point[];
  /** Photo sous le titre */
  image?: Visuel | null;
  colle?: boolean;
  /** Ce qui suit la liste */
  children?: React.ReactNode;
};

/** Un titre à gauche et la liste détaillée à droite. */
export function ListePoints({ titre, points, image, colle, children }: Props) {
  if (points.length === 0 && !image && !children) return null;
  return (
    <Section colle={colle}>
      <Colonnes>
        <div>
          {titre && <h2>{titre}</h2>}
          {image && (
            <Photo className={styles.photo} image={image} ratio={0.85} sizes={tailles(460, "(max-width: 900px) 90vw")} />
          )}
        </div>
        <div>
          {points.length > 0 && <Lignes points={points} />}
          {children}
        </div>
      </Colonnes>
    </Section>
  );
}
