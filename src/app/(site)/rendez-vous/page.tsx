import { Calendrier } from "@/components/formulaires/Calendrier";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { Section } from "@/components/ui/Section";
import { pageRendezVous } from "@/content/pages/rendez-vous";
import { filDAriane } from "@/lib/donnees-structurees";
import { joindre } from "@/lib/joindre";
import { metadonneesPage } from "@/lib/page";
import { lisTextes } from "@/lib/strapi/pages";
import { introuvable } from "@/lib/strapi/redirections";
import { lisReglages } from "@/lib/strapi/reglages";

const adresse = "/rendez-vous";

export const generateMetadata = () => metadonneesPage(adresse);

export default async function PageRendezVous() {
  const { nom, titre, intro } = (await lisTextes(adresse)) ?? (await introuvable(adresse));
  const reglages = await lisReglages();
  const { creneaux, mois, invite, fin } = pageRendezVous.calendrier;
  const contact = joindre(reglages);

  return (
    <Page donnees={[filDAriane({ texte: nom, href: adresse })]}>
      <TitrePage titre={titre} intro={intro} />
      <Section colle>
        <Calendrier
          creneaux={creneaux}
          mois={mois}
          invite={{
            titre: invite,
            texte: reglages.telephone ? `Ou appelez le ${reglages.telephone.texte}.` : "",
          }}
          fin={{
            titre: fin.titre,
            texte: `${fin.texte} ${contact ? `${contact} pour demander ce créneau` : "Créneau demandé"} :`,
          }}
        />
      </Section>
    </Page>
  );
}
