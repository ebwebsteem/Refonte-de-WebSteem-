import { TableauDeBord } from "@/components/sections/TableauDeBord";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { pageEspaceClient } from "@/content/pages/espace-client";
import { metadonnees } from "@/lib/seo";

const { nom, titre, intro, etat, demandes } = pageEspaceClient;

export const generateMetadata = () => metadonnees({ adresse: "/espace-client", titre: nom, description: intro });

export default function PageEspaceClient() {
  return (
    <Page>
      <TitrePage titre={titre} intro={intro} />
      <TableauDeBord etat={etat} demandes={demandes} />
    </Page>
  );
}
