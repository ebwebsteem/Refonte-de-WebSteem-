import { AppelRendezVous } from "@/components/sections/AppelRendezVous";
import { MurLogos } from "@/components/sections/MurLogos";
import { TitrePage } from "@/components/sections/TitrePage";
import { TousLesAvis } from "@/components/sections/TousLesAvis";
import { Page } from "@/components/structure/Page";
import { pageReferences } from "@/content/pages/references";
import { metadonnees } from "@/lib/seo";

const { nom, titre, intro, logos, avis, fin } = pageReferences;

export const generateMetadata = () => metadonnees({ adresse: "/references", titre: nom, description: intro });

export default function PageReferences() {
  return (
    <Page>
      <TitrePage titre={titre} intro={intro} />
      <MurLogos logos={logos} />
      <TousLesAvis {...avis} />
      <AppelRendezVous {...fin} />
    </Page>
  );
}
