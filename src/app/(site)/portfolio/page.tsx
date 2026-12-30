import type { Metadata } from "next";
import { MurProjets } from "@/components/sections/MurProjets";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { pageProjets } from "@/content/pages/projets";

const { nom, titre, intro, filtres, projets } = pageProjets;

export const metadata: Metadata = { title: nom, description: intro, alternates: { canonical: "/portfolio" } };

export default function PageProjets() {
  return (
    <Page>
      <TitrePage titre={titre} intro={intro} />
      <MurProjets filtres={filtres} projets={projets} />
    </Page>
  );
}
