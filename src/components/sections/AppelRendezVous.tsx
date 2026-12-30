import { rendezVous } from "@/content/navigation";
import type { LienTexte } from "@/content/types";
import { BoutonLien } from "../ui/Bouton";
import { Lien } from "../ui/Lien";
import texteCommun from "../ui/texte.module.css";
import { Appel } from "./Appel";
import styles from "./AppelRendezVous.module.css";

type Props = {
  titre: string;
  texte: string;
  /** Lien à côté du bouton de rendez-vous */
  lien: LienTexte;
  filet?: boolean;
};

/** Fin de page : une question, une phrase, puis le bouton de rendez-vous et un lien. */
export function AppelRendezVous({ titre, texte, lien, filet }: Props) {
  return (
    <Appel ton="brume" titre={titre} texte={texte} filet={filet}>
      <div className={`${texteCommun.gestes} ${styles.gestes}`}>
        <BoutonLien href={rendezVous.href}>{rendezVous.texte}</BoutonLien>
        <Lien href={lien.href}>{lien.texte}</Lien>
      </div>
    </Appel>
  );
}
