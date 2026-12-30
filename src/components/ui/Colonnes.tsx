import styles from "./Colonnes.module.css";

type Props = React.ComponentProps<"div"> & {
  /**
   * Partage de la largeur : 5/8 par défaut, « moitie », « sommaire » (1/2,4) et
   * « faits » (1,7/1). Les deux derniers restent côte à côte sur mobile.
   */
  parts?: "moitie" | "sommaire" | "faits";
  /** Aligne les deux blocs sur leur bas */
  enBas?: boolean;
};

/** Deux blocs côte à côte. */
export function Colonnes({ parts, enBas, className, ...props }: Props) {
  const classes = [styles.colonnes, parts && styles[parts], enBas && styles.enBas, className];
  return <div className={classes.filter(Boolean).join(" ")} {...props} />;
}
