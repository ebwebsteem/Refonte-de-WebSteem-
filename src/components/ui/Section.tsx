import relief from "./relief.module.css";
import styles from "./Section.module.css";
import tons from "./tons.module.css";

type Props = React.ComponentProps<"section"> & {
  ton?: "brume" | "peche" | "bleu";
  /** Sans marge en haut, pour suivre directement le titre de la page */
  colle?: boolean;
};

/** Bande de page : marges, largeur maximale du contenu et couleur de fond. */
export function Section({ ton, colle, className, ...props }: Props) {
  const classes = [
    styles.section,
    colle && styles.colle,
    ton && tons[ton],
    ton === "bleu" && `${relief.relief} ${relief.glisse}`,
    className,
  ];
  return <section className={classes.filter(Boolean).join(" ")} {...props} />;
}
