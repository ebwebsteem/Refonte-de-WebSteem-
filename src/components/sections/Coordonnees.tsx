import type { Membre } from "@/content/equipe";
import { site } from "@/content/site";
import type { LienTexte } from "@/content/types";
import { tailles } from "@/lib/tailles";
import { visuelLocal } from "@/lib/visuels";
import { Lien } from "../ui/Lien";
import { Photo } from "../ui/Photo";
import texteCommun from "../ui/texte.module.css";
import styles from "./Coordonnees.module.css";

type Props = { personne: Membre; titre: string; bureaux: string[]; lien: LienTexte };

/** Qui répond, son téléphone, son e-mail et les bureaux. */
export function Coordonnees({ personne, titre, bureaux, lien }: Props) {
  return (
    <>
      <Photo className={styles.photo} image={visuelLocal(personne.photo, personne.nom)} ratio={1} sizes={tailles(180)} />
      <h2>{titre}</h2>
      <p className={styles.directes}>
        <a href={site.telephone.href}>{site.telephone.texte}</a>
        <br />
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
      <p className={texteCommun.note}>
        {bureaux.map((bureau) => (
          <span key={bureau} className={styles.bureau}>
            {bureau}
          </span>
        ))}
      </p>
      <Lien href={lien.href}>{lien.texte}</Lien>
    </>
  );
}
