import Image from "next/image";
import { texteAlternatif } from "@/lib/visuels";
import type { Visuel } from "@/types/contenus";
import styles from "./Photo.module.css";

type Props = {
  /** Sans image (article sans illustration), un aplat bleu garde la place */
  image: Visuel | null;
  /** Texte écrit à côté de la photo : son texte alternatif ne le répète pas */
  voisin?: string;
  /** Proportions du cadre : largeur / hauteur */
  ratio?: number;
  /** Largeur d'affichage, pour que le navigateur choisisse le bon fichier */
  sizes: string;
  fondu?: boolean;
  /** Photo visible dès l'arrivée sur la page */
  prioritaire?: boolean;
  className?: string;
  /** Ce qui se pose sur la photo (voile d'un projet) */
  children?: React.ReactNode;
};

/** Photo cadrée aux coins légèrement arrondis. */
export function Photo({ image, voisin, ratio, sizes, fondu, prioritaire, className, children }: Props) {
  return (
    <div
      className={[styles.photo, fondu && styles.fondu, !image && styles.vide, className].filter(Boolean).join(" ")}
      style={ratio ? ({ "--ar": ratio } as React.CSSProperties) : undefined}
    >
      {image && (
        <Image
          src={image.src}
          alt={texteAlternatif(image, voisin)}
          fill
          sizes={sizes}
          loading={prioritaire ? "eager" : "lazy"}
        />
      )}
      {children}
    </div>
  );
}
