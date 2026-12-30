import type { Avis } from "@/types/contenus";
import { Section } from "../ui/Section";
import { Temoignage } from "../ui/Temoignage";

/** L'avis du client, sur la page de son projet. */
export function AvisProjet({ avis }: { avis: Avis }) {
  return (
    <Section colle>
      <Temoignage avis={avis} sansLien />
    </Section>
  );
}
