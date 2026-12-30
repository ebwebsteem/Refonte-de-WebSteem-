import type { Membre } from "@/content/equipe";
import styles from "./ListeGens.module.css";
import { Photo } from "./Photo";

const TAILLES = {
  quatre: "(max-width: 800px) 45vw, 300px",
  trois: "(max-width: 800px) 45vw, 410px",
  huit: "(max-width: 560px) 45vw, (max-width: 1080px) 22vw, 150px",
};

type Props = {
  gens: Membre[];
  /** Nombre de photos par ligne sur ordinateur */
  colonnes?: keyof typeof TAILLES;
};

/** Portraits avec le nom et le rôle de chaque personne. */
export function ListeGens({ gens, colonnes = "quatre" }: Props) {
  const variante = colonnes === "quatre" ? "" : styles[colonnes];
  return (
    <ul className={`${styles.gens} ${variante}`.trim()}>
      {gens.map((personne) => (
        <li key={personne.id}>
          <Photo src={personne.photo} alt="" ratio={1} sizes={TAILLES[colonnes]} />
          <b>{personne.nom}</b>
          <span>{personne.role}</span>
        </li>
      ))}
    </ul>
  );
}
