import { tailles } from "@/lib/tailles";
import type { LienTexte, Membre, Reglages } from "@/types/contenus";
import { Lien } from "../ui/Lien";
import { Photo } from "../ui/Photo";
import texteCommun from "../ui/texte.module.css";
import styles from "./Coordonnees.module.css";

type Props = Pick<Reglages, "telephone" | "email"> & {
  personne: Membre | null;
  titre: string;
  /** Un bureau par ligne */
  bureaux: string;
  lien: LienTexte | null;
};

/** Qui répond, son téléphone, son e-mail et les bureaux. */
export function Coordonnees({ personne, titre, telephone, email, bureaux, lien }: Props) {
  return (
    <>
      {personne?.photo && <Photo className={styles.photo} image={personne.photo} ratio={1} sizes={tailles(180)} />}
      {titre && <h2>{titre}</h2>}
      {(telephone || email) && (
        <p className={styles.directes}>
          {telephone && <a href={telephone.href}>{telephone.texte}</a>}
          {telephone && email && <br />}
          {email && <a href={`mailto:${email}`}>{email}</a>}
        </p>
      )}
      {bureaux && (
        <p className={texteCommun.note}>
          {bureaux.split("\n").map((bureau) => (
            <span key={bureau} className={styles.bureau}>
              {bureau}
            </span>
          ))}
        </p>
      )}
      {lien && <Lien href={lien.href}>{lien.texte}</Lien>}
    </>
  );
}
