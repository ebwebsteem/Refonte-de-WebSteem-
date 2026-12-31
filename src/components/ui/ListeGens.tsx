import { tailles } from "@/lib/tailles";
import type { Membre } from "@/types/contenus";
import { LienLinkedin, MarqueLinkedin } from "./LienLinkedin";
import styles from "./ListeGens.module.css";
import { Photo } from "./Photo";

const TAILLES = {
  quatre: tailles(300, "(max-width: 800px) 45vw"),
  trois: tailles(410, "(max-width: 800px) 45vw"),
  huit: tailles(150, "(max-width: 560px) 45vw, (max-width: 1080px) 22vw"),
};

type Props = {
  gens: Membre[];
  /** Nombre de photos par ligne sur ordinateur */
  colonnes?: keyof typeof TAILLES;
  /** Chaque carte mène au profil LinkedIn de la personne */
  profils?: boolean;
};

/** Portraits avec le nom et le rôle de chaque personne. */
export function ListeGens({ gens, colonnes = "quatre", profils }: Props) {
  const classes = [styles.gens, colonnes !== "quatre" && styles[colonnes], profils && styles.profils];
  return (
    <ul className={classes.filter(Boolean).join(" ")}>
      {gens.map((personne) => {
        const carte = (
          <>
            <Photo image={personne.photo} voisin={personne.nom} ratio={1} sizes={TAILLES[colonnes]}>
              {profils && <MarqueLinkedin personne={personne} />}
            </Photo>
            <b>{personne.nom}</b>
          </>
        );
        return (
          <li key={personne.id}>
            {profils ? (
              <LienLinkedin personne={personne} className={styles.profil}>
                {carte}
              </LienLinkedin>
            ) : (
              carte
            )}
            <span>{personne.role}</span>
          </li>
        );
      })}
    </ul>
  );
}
