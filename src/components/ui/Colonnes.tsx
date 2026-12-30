import styles from "./Colonnes.module.css";

type Props = React.ComponentProps<"div"> & {
  /**
   * Partage de la largeur : 5/8 par défaut, « moitie », « sommaire » (1/2,4) et
   * « faits » (1,7/1). Les deux derniers restent côte à côte sur mobile.
   */
  parts?: "moitie" | "sommaire" | "faits";
};

/** Deux blocs côte à côte. */
export function Colonnes({ parts, className, ...props }: Props) {
  const classes = [styles.colonnes, parts && styles[parts], className];
  return <div className={classes.filter(Boolean).join(" ")} {...props} />;
}
