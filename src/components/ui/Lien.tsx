import Link from "next/link";
import styles from "./Lien.module.css";

/** Le même dessin sur un simple texte, dans un bloc qui est déjà un lien. */
export function TexteLien({ children }: { children: React.ReactNode }) {
  return <span className={styles.lien}>{children}</span>;
}

/** Lien de texte souligné vers une autre page. */
export function Lien({ className, ...props }: React.ComponentProps<typeof Link>) {
  return <Link className={`${styles.lien} ${className ?? ""}`.trim()} {...props} />;
}
