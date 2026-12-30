import type { Metadata } from "next";
import { AppelRendezVous } from "@/components/sections/AppelRendezVous";
import { MurLogos } from "@/components/sections/MurLogos";
import { TitrePage } from "@/components/sections/TitrePage";
import { TousLesAvis } from "@/components/sections/TousLesAvis";
import { Page } from "@/components/structure/Page";
import { pageReferences } from "@/content/pages/references";

const { nom, titre, intro, logos, avis, fin } = pageReferences;

export const metadata: Metadata = { title: nom, description: intro, alternates: { canonical: "/references" } };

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
