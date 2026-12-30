import Link from "next/link";
import styles from "./Lien.module.css";

/** Lien de texte souligné vers une autre page. */
export function Lien({ className, ...props }: React.ComponentProps<typeof Link>) {
  return <Link className={`${styles.lien} ${className ?? ""}`.trim()} {...props} />;
}
