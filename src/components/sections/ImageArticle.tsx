import { tailles } from "@/lib/tailles";
import type { Visuel } from "@/types/contenus";
import { Colonnes } from "../ui/Colonnes";
import { Photo } from "../ui/Photo";
import { Section } from "../ui/Section";
import styles from "./ImageArticle.module.css";

/**
 * Image d'un article, alignée sur son texte. Elle est montrée en entier : ces
 * images contiennent souvent du texte, qu'un recadrage couperait.
 */
export function ImageArticle({ image }: { image: Visuel | null }) {
  if (!image) return null;
  const { largeur = 3, hauteur = 2 } = image;
  return (
    <Section colle>
      <Colonnes parts="sommaire">
        <Photo
          className={styles.image}
          image={image}
          ratio={largeur / hauteur}
          sizes={tailles(760, "(max-width: 900px) 90vw, (max-width: 1100px) 65vw")}
          prioritaire
        />
      </Colonnes>
    </Section>
  );
}
