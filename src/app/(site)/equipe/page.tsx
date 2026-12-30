import type { Metadata } from "next";
import { Gens } from "@/components/sections/Gens";
import { Portrait } from "@/components/sections/Portrait";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { pageEquipe } from "@/content/pages/equipe";

const { nom, titre, intro, gerant, equipe, partenaires } = pageEquipe;

export const metadata: Metadata = { title: nom, description: intro, alternates: { canonical: "/equipe" } };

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
