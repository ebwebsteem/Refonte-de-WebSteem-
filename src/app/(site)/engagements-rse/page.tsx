import type { Metadata } from "next";
import { ListePoints } from "@/components/sections/ListePoints";
import { RaisonDetre } from "@/components/sections/RaisonDetre";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { pageEngagements } from "@/content/pages/engagements";

const { nom, titre, intro, raison, liste } = pageEngagements;

export const metadata: Metadata = { title: nom, description: intro, alternates: { canonical: "/engagements-rse" } };

export default function PageEngagements() {
  return (
    <Page>
      <TitrePage titre={titre} intro={intro} />
      <RaisonDetre {...raison} />
      <ListePoints {...liste} />
    </Page>
  );
}
