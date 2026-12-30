import { Introuvable } from "@/components/sections/Introuvable";
import { metadonneesIntrouvable } from "@/content/pages/introuvable";
import SiteLayout from "./(site)/layout";

export const metadata = metadonneesIntrouvable;

/** Toute autre adresse inconnue. Elle n'est dans aucun dossier du site : on lui donne le même cadre. */
export default function AdresseInconnue() {
  return (
    <SiteLayout>
      <Introuvable />
    </SiteLayout>
  );
}
