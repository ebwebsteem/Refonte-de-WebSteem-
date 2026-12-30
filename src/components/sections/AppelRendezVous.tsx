import { rendezVous } from "@/content/navigation";
import { lisLiensOuverts } from "@/lib/strapi/ouverture";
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
export async function AppelRendezVous({ titre, texte, lien, filet }: Props) {
  const ouvert = await lisLiensOuverts();
  const bouton = ouvert(rendezVous);
  const suite = ouvert(lien);
  if (!titre && !texte) return null;
  return (
    <Appel ton="brume" titre={titre} texte={texte} filet={filet}>
      {bouton && <BoutonLien href={bouton.href}>{bouton.texte}</BoutonLien>}
      {suite && <Lien href={suite.href}>{suite.texte}</Lien>}
    </Appel>
  );
}
