import { Gens } from "@/components/sections/Gens";
import { Portrait } from "@/components/sections/Portrait";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { pageEquipe } from "@/content/pages/equipe";
import { metadonnees } from "@/lib/seo";

const { nom, titre, intro, gerant, equipe, partenaires } = pageEquipe;

export const generateMetadata = () => metadonnees({ adresse: "/equipe", titre: nom, description: intro });

export default function PageEquipe() {
  return (
    <Page>
      <TitrePage titre={titre} intro={intro} />
      <Portrait {...gerant} />
      <Gens {...equipe} colonnes="trois" />
      <Gens {...partenaires} colle />
    </Page>
  );
}
