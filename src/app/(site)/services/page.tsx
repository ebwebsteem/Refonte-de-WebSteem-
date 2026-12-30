import { FamilleServices } from "@/components/sections/FamilleServices";
import { OffresADemarrer } from "@/components/sections/OffresADemarrer";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { pageServices } from "@/content/pages/services";
import { services } from "@/content/services";
import { filDAriane, listeServices } from "@/lib/donnees-structurees";
import { metadonnees } from "@/lib/seo";

const { nom, titre, intro, familles, offres } = pageServices;

export const generateMetadata = () => metadonnees({ adresse: "/services", titre: nom, description: intro });

export default function PageServices() {
  return (
    <Page donnees={[filDAriane({ texte: nom, href: "/services" }), listeServices(nom, services)]}>
      <TitrePage titre={titre} intro={intro} />
      {familles.map((famille, rang) => (
        <FamilleServices key={famille.titre} {...famille} photoAGauche={rang % 2 === 0} />
      ))}
      <OffresADemarrer {...offres} />
    </Page>
  );
}
