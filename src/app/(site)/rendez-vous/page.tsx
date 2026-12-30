import { Calendrier } from "@/components/formulaires/Calendrier";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { Section } from "@/components/ui/Section";
import { pageRendezVous } from "@/content/pages/rendez-vous";
import { filDAriane } from "@/lib/donnees-structurees";
import { joindre } from "@/lib/joindre";
import { metadonnees } from "@/lib/seo";
import { lisReglages } from "@/lib/strapi/reglages";

const { nom, titre, intro, calendrier } = pageRendezVous;

export const generateMetadata = () => metadonnees({ adresse: "/rendez-vous", titre: nom, description: intro });

export default async function PageRendezVous() {
  const reglages = await lisReglages();
  const { creneaux, mois, invite, fin } = calendrier;
  const contact = joindre(reglages);

  return (
    <Page donnees={[filDAriane({ texte: nom, href: "/rendez-vous" })]}>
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
