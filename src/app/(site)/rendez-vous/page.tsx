import { Calendrier } from "@/components/formulaires/Calendrier";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { Section } from "@/components/ui/Section";
import { pageRendezVous } from "@/content/pages/rendez-vous";
import { filDAriane } from "@/lib/donnees-structurees";
import { metadonnees } from "@/lib/seo";

const { nom, titre, intro, calendrier } = pageRendezVous;

export const generateMetadata = () => metadonnees({ adresse: "/rendez-vous", titre: nom, description: intro });

export default function PageRendezVous() {
  return (
    <Page donnees={[filDAriane({ texte: nom, href: "/rendez-vous" })]}>
      <TitrePage titre={titre} intro={intro} />
      <Section colle>
        <Calendrier {...calendrier} />
      </Section>
    </Page>
  );
}
