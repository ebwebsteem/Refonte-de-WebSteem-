import { FormulaireContact } from "@/components/formulaires/FormulaireContact";
import { Coordonnees } from "@/components/sections/Coordonnees";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { AvecAparte } from "@/components/ui/AvecAparte";
import { Section } from "@/components/ui/Section";
import { pageContact } from "@/content/pages/contact";
import { metadonnees } from "@/lib/seo";

const { nom, titre, description, coordonnees, formulaire } = pageContact;

export const generateMetadata = () => metadonnees({ adresse: "/contact", titre: nom, description });

export default function PageContact() {
  return (
    <Page>
      <TitrePage titre={titre} variante="large" />
      <Section colle>
        <AvecAparte aparte={<Coordonnees {...coordonnees} />}>
          <FormulaireContact {...formulaire} />
        </AvecAparte>
      </Section>
    </Page>
  );
}
