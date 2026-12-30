import { ListePoints } from "@/components/sections/ListePoints";
import { RaisonDetre } from "@/components/sections/RaisonDetre";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { pageEngagements } from "@/content/pages/engagements";
import { filDAriane } from "@/lib/donnees-structurees";
import { metadonnees } from "@/lib/seo";

const { nom, titre, intro, raison, liste } = pageEngagements;

export const generateMetadata = () => metadonnees({ adresse: "/engagements-rse", titre: nom, description: intro });

export default function PageEngagements() {
  return (
    <Page donnees={[filDAriane({ texte: nom, href: "/engagements-rse" })]}>
      <TitrePage titre={titre} intro={intro} />
      <RaisonDetre {...raison} />
      <ListePoints {...liste} />
    </Page>
  );
}
