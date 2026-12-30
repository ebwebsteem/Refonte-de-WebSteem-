import { FamilleServices } from "@/components/sections/FamilleServices";
import { OffresADemarrer } from "@/components/sections/OffresADemarrer";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { pageServices } from "@/content/pages/services";
import { filDAriane, listeServices } from "@/lib/donnees-structurees";
import { metadonnees, metadonneesIntrouvable } from "@/lib/seo";
import { lisOffres } from "@/lib/strapi/offres";
import { introuvable } from "@/lib/strapi/redirections";
import { lisPageServices, lisServices } from "@/lib/strapi/services";

export async function generateMetadata() {
  const page = await lisPageServices();
  if (!page) return metadonneesIntrouvable;
  return metadonnees({ adresse: "/services", titre: page.nom, description: page.intro, seo: page.seo });
}

export default async function PageServices() {
  const [page, services, offres] = await Promise.all([lisPageServices(), lisServices(), lisOffres()]);
  if (!page) return introuvable("/services");

  return (
    <Page donnees={[filDAriane({ texte: page.nom, href: "/services" }), listeServices(page.nom, services)]}>
      <TitrePage titre={page.titre} intro={page.intro} />
      {page.familles.map(({ titre, texte, image, services }, rang) => (
        <FamilleServices
          key={titre}
          titre={titre}
          texte={texte}
          image={image}
          services={services.map(({ id, nomCourt, resume }) => ({
            nom: nomCourt,
            precision: resume,
            href: `/services/${id}`,
          }))}
          photoAGauche={rang % 2 === 0}
        />
      ))}
      <OffresADemarrer
        titre={page.offres}
        action={pageServices.offres.action}
        offres={offres.map(({ id, nom, intro }) => ({ titre: nom, texte: intro, href: `/offres/${id}` }))}
      />
    </Page>
  );
}
