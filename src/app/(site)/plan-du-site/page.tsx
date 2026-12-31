import { ColonnesLiens } from "@/components/sections/ColonnesLiens";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { filDAriane } from "@/lib/donnees-structurees";
import { metadonneesPage } from "@/lib/page";
import { colonnesDuPlan } from "@/lib/plan";
import { lisTextes } from "@/lib/strapi/pages";
import { introuvable } from "@/lib/strapi/redirections";

const adresse = "/plan-du-site";

export const generateMetadata = () => metadonneesPage(adresse);

export default async function PagePlan() {
  const { nom, titre, intro } = (await lisTextes(adresse)) ?? (await introuvable(adresse));

  return (
    <Page donnees={[filDAriane({ texte: nom, href: adresse })]}>
      <TitrePage titre={titre} intro={intro} />
      <ColonnesLiens colonnes={await colonnesDuPlan()} />
    </Page>
  );
}
