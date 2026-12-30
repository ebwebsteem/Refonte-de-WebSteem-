import type { Metadata } from "next";
import { FamilleServices } from "@/components/sections/FamilleServices";
import { OffresADemarrer } from "@/components/sections/OffresADemarrer";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { pageServices } from "@/content/pages/services";

const { nom, titre, intro, familles, offres } = pageServices;

export const metadata: Metadata = { title: nom, description: intro, alternates: { canonical: "/services" } };

export default function PageServices() {
  return (
    <Page>
      <TitrePage titre={titre} intro={intro} />
      {familles.map((famille, rang) => (
        <FamilleServices key={famille.titre} {...famille} photoAGauche={rang % 2 === 0} />
      ))}
      <OffresADemarrer {...offres} />
    </Page>
  );
}
