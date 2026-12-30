import { AppelRendezVous } from "@/components/sections/AppelRendezVous";
import { MurLogos } from "@/components/sections/MurLogos";
import { TitrePage } from "@/components/sections/TitrePage";
import { TousLesAvis } from "@/components/sections/TousLesAvis";
import { Page } from "@/components/structure/Page";
import { filDAriane } from "@/lib/donnees-structurees";
import { metadonneesPage } from "@/lib/page";
import { lisAvis, lisLogos } from "@/lib/strapi/clients";
import { lisTextes } from "@/lib/strapi/pages";
import { introuvable } from "@/lib/strapi/redirections";

const adresse = "/references";

export const generateMetadata = () => metadonneesPage(adresse);

export default async function PageReferences() {
  const { nom, titre, intro, titreSection, encadre } = (await lisTextes(adresse)) ?? (await introuvable(adresse));
  const [logos, avis] = await Promise.all([lisLogos(), lisAvis()]);

  return (
    <Page donnees={[filDAriane({ texte: nom, href: adresse })]}>
      <TitrePage titre={titre} intro={intro} />
      <MurLogos logos={logos} />
      <TousLesAvis titre={titreSection} avis={avis} />
      <AppelRendezVous {...encadre} />
    </Page>
  );
}
