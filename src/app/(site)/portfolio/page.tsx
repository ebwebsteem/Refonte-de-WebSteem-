import { MurProjets } from "@/components/sections/MurProjets";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { pageProjets } from "@/content/pages/projets";
import { filDAriane, listeProjets } from "@/lib/donnees-structurees";
import { metadonnees } from "@/lib/seo";

const { nom, titre, intro, filtres, projets } = pageProjets;

export const generateMetadata = () => metadonnees({ adresse: "/portfolio", titre: nom, description: intro });

export default function PageProjets() {
  return (
    <Page donnees={[filDAriane({ texte: nom, href: "/portfolio" }), listeProjets(nom, projets)]}>
      <TitrePage titre={titre} intro={intro} />
      <MurProjets filtres={filtres} projets={projets} />
    </Page>
  );
}
