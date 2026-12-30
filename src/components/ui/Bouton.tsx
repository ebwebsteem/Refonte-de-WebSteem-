import Link from "next/link";
import styles from "./Bouton.module.css";

type BoutonLienProps = React.ComponentProps<typeof Link>;

/** Lien en forme de bouton orange : il mène à une page. */
export function BoutonLien({ className, ...props }: BoutonLienProps) {
  return <Link className={`${styles.bouton} ${className ?? ""}`.trim()} {...props} />;
}

type BoutonProps = React.ComponentProps<"button"> & {
  /** Version discrète : contour bleu sans fond */
  clair?: boolean;
};

/** Vrai bouton : il agit sur la page (étape suivante, envoi…). */
export function Bouton({ clair, className, type = "button", ...props }: BoutonProps) {
  const classes = [styles.bouton, clair && styles.clair, className];
  return <button type={type} className={classes.filter(Boolean).join(" ")} {...props} />;
}
