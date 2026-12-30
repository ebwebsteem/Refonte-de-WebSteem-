import { rendezVous } from "@/content/navigation";
import type { LienTexte } from "@/types/contenus";
import { BoutonLien } from "../ui/Bouton";
import { Lien } from "../ui/Lien";
import { Appel } from "./Appel";

type Props = {
  titre: string;
  texte: string;
  /** Lien à côté du bouton de rendez-vous */
  lien: LienTexte | null;
  filet?: boolean;
};

/** Fin de page : une question, une phrase, puis le bouton de rendez-vous et un lien. */
export function AppelRendezVous({ titre, texte, lien, filet }: Props) {
  return (
    <Appel ton="brume" titre={titre} texte={texte} filet={filet}>
      <BoutonLien href={rendezVous.href}>{rendezVous.texte}</BoutonLien>
      {lien && <Lien href={lien.href}>{lien.texte}</Lien>}
    </Appel>
  );
}
