import Image from "next/image";
import styles from "./Photo.module.css";

type Props = {
  /** Sans image (article sans illustration), un aplat bleu garde la place */
  src: string | null;
  /** Vide quand la photo répète le texte voisin */
  alt: string;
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
export function Photo({ src, alt, ratio, sizes, fondu, prioritaire, className, children }: Props) {
  return (
    <div
      className={[styles.photo, fondu && styles.fondu, !src && styles.vide, className].filter(Boolean).join(" ")}
      style={ratio ? ({ "--ar": ratio } as React.CSSProperties) : undefined}
    >
      {src && <Image src={src} alt={alt} fill sizes={sizes} loading={prioritaire ? "eager" : "lazy"} />}
      {children}
    </div>
  );
}
