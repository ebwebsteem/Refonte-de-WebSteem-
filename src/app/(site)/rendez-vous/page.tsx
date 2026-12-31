import { FormulaireRendezVous } from "@/components/formulaires/FormulaireRendezVous";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { Section } from "@/components/ui/Section";
import { pageRendezVous } from "@/content/pages/rendez-vous";
import { filDAriane } from "@/lib/donnees-structurees";
import { metadonneesPage } from "@/lib/page";
import { lisTextes } from "@/lib/strapi/pages";
import { introuvable } from "@/lib/strapi/redirections";
import { lisReglages } from "@/lib/strapi/reglages";

const adresse = "/rendez-vous";

export const generateMetadata = () => metadonneesPage(adresse);

export default async function PageRendezVous() {
  const { nom, titre, intro } = (await lisTextes(adresse)) ?? (await introuvable(adresse));
  const { telephone, email } = await lisReglages();

  return (
    <Page donnees={[filDAriane({ texte: nom, href: adresse })]}>
      <TitrePage titre={titre} intro={intro} />
      <Section colle>
        <FormulaireRendezVous invite={pageRendezVous.calendrier.invite} joindre={{ telephone, email }} />
      </Section>
    </Page>
  );
}
