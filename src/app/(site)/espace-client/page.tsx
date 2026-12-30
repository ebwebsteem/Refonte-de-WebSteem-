import type { Metadata } from "next";
import { TableauDeBord } from "@/components/sections/TableauDeBord";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { pageEspaceClient } from "@/content/pages/espace-client";

const { nom, titre, intro, etat, demandes } = pageEspaceClient;

export const metadata: Metadata = { title: nom, description: intro, alternates: { canonical: "/espace-client" } };

export default function PageEspaceClient() {
  return (
    <Page>
      <TitrePage titre={titre} intro={intro} />
      <TableauDeBord etat={etat} demandes={demandes} />
    </Page>
  );
}
