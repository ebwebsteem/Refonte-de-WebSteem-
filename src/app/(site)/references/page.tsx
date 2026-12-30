import { AppelRendezVous } from "@/components/sections/AppelRendezVous";
import { MurLogos } from "@/components/sections/MurLogos";
import { TitrePage } from "@/components/sections/TitrePage";
import { TousLesAvis } from "@/components/sections/TousLesAvis";
import { Page } from "@/components/structure/Page";
import { pageReferences } from "@/content/pages/references";
import { filDAriane } from "@/lib/donnees-structurees";
import { metadonnees } from "@/lib/seo";
import { lisAvis, lisLogos } from "@/lib/strapi/clients";

const { nom, titre, intro, avis: textesAvis, fin } = pageReferences;

export const generateMetadata = () => metadonnees({ adresse: "/references", titre: nom, description: intro });

export default async function PageReferences() {
  const [logos, avis] = await Promise.all([lisLogos(), lisAvis()]);

  return (
    <Page donnees={[filDAriane({ texte: nom, href: "/references" })]}>
      <TitrePage titre={titre} intro={intro} />
      <MurLogos logos={logos} />
      <TousLesAvis titre={textesAvis.titre} avis={avis} />
      <AppelRendezVous {...fin} />
    </Page>
  );
}
