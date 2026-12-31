import { MurProjets } from "@/components/sections/MurProjets";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { filDAriane, listeProjets } from "@/lib/donnees-structurees";
import { metadonneesPage } from "@/lib/page";
import { lisTextes } from "@/lib/strapi/pages";
import { lisFiltres } from "@/lib/strapi/prestations";
import { lisProjets, resumeProjet } from "@/lib/strapi/projets";
import { introuvable } from "@/lib/strapi/redirections";

const adresse = "/portfolio";

export const generateMetadata = () => metadonneesPage(adresse);

export default async function PageProjets() {
  const { nom, titre, intro } = (await lisTextes(adresse)) ?? (await introuvable(adresse));
  const projets = await lisProjets();
  const filtres = await lisFiltres(projets);

  return (
    <Page donnees={[filDAriane({ texte: nom, href: adresse }), listeProjets(nom, projets)]}>
      <TitrePage titre={titre} intro={intro} />
      <MurProjets filtres={filtres} projets={projets.map(resumeProjet)} />
    </Page>
  );
}
