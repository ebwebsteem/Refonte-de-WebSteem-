import relief from "./relief.module.css";
import styles from "./Section.module.css";
import tons from "./tons.module.css";

type Props = React.ComponentProps<"section"> & {
  ton?: "brume" | "peche" | "bleu";
};

/** Bande de page : marges, largeur maximale du contenu et couleur de fond. */
export function Section({ ton, className, ...props }: Props) {
  const classes = [
    styles.section,
    ton && tons[ton],
    ton === "bleu" && `${relief.relief} ${relief.glisse}`,
    className,
  ];
  return <section className={classes.filter(Boolean).join(" ")} {...props} />;
}
