import type { Membre } from "@/types/contenus";
import { IconeReseau } from "../structure/IconeReseau";
import styles from "./LienLinkedin.module.css";

type Props = {
  personne: Membre;
  className?: string;
  children: React.ReactNode;
};

/** Mène au profil LinkedIn d'une personne, dans un nouvel onglet. Sans profil, le contenu reste seul. */
export function LienLinkedin({ personne: { nom, linkedin }, className, children }: Props) {
  if (!linkedin) return children;
  return (
    <a
      className={`${styles.lien} ${className ?? ""}`.trim()}
      href={linkedin}
      target="_blank"
      rel="noopener"
      aria-label={`LinkedIn de ${nom}`}
    >
      {children}
    </a>
  );
}

/** Sur la photo : le logo dans le coin, et un voile au survol ou au clavier. */
export function MarqueLinkedin({ personne }: Pick<Props, "personne">) {
  if (!personne.linkedin) return null;
  return (
    <>
      <i className={styles.voile} aria-hidden="true" />
      <i className={styles.logo} aria-hidden="true">
        <IconeReseau id="linkedin" />
      </i>
    </>
  );
}
