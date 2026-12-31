import styles from "./TeteSection.module.css";

type Props = {
  titre: string;
  /** Largeur maximale du titre, en em : règle l'endroit où il passe à la ligne */
  largeur?: number;
  /** Angle de la flèche guide quand elle se pose à droite du titre */
  angle: number;
  id?: string;
  /** Décor de fête posé sur la ligne du titre */
  children?: React.ReactNode;
};

/** Titre de section et, à droite, la place où la flèche guide vient se poser. */
export function TeteSection({ titre, largeur, angle, id, children }: Props) {
  return (
    <div className={styles.tete} id={id}>
      {titre && <h2 style={largeur ? { maxWidth: `${largeur}em` } : undefined}>{titre}</h2>}
      <i className={styles.halte} data-halte={angle} aria-hidden="true" />
      {children}
    </div>
  );
}
