import styles from "./AvecAparte.module.css";

type Props = {
  aparte: React.ReactNode;
  /** Le contenu de l'à-côté change après un choix : il est lu à voix haute */
  vivant?: boolean;
  children: React.ReactNode;
};

/** Un bloc principal et, à sa droite, des informations plus courtes. */
export function AvecAparte({ aparte, vivant, children }: Props) {
  return (
    <div className={styles.cote}>
      {children}
      <aside className={styles.aparte} aria-live={vivant ? "polite" : undefined}>
        {aparte}
      </aside>
    </div>
  );
}
