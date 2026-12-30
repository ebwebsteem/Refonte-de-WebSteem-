import { ListePoints } from "@/components/sections/ListePoints";
import { RaisonDetre } from "@/components/sections/RaisonDetre";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { filDAriane } from "@/lib/donnees-structurees";
import { metadonnees, metadonneesIntrouvable } from "@/lib/seo";
import { lisPageEngagements } from "@/lib/strapi/engagements";
import { introuvable } from "@/lib/strapi/redirections";

const adresse = "/engagements-rse";

export async function generateMetadata() {
  const page = await lisPageEngagements();
  if (!page) return metadonneesIntrouvable;
  return metadonnees({ adresse, titre: page.nom, description: page.intro, seo: page.seo });
}

export default async function PageEngagements() {
  const { nom, titre, intro, raison, liste } = (await lisPageEngagements()) ?? (await introuvable(adresse));

  return (
    <Page donnees={[filDAriane({ texte: nom, href: adresse })]}>
      <TitrePage titre={titre} intro={intro} />
      <RaisonDetre {...raison} />
      <ListePoints {...liste} />
    </Page>
  );
}
