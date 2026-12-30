import { FormulaireContact } from "@/components/formulaires/FormulaireContact";
import { Coordonnees } from "@/components/sections/Coordonnees";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { AvecAparte } from "@/components/ui/AvecAparte";
import { Section } from "@/components/ui/Section";
import { pageContact } from "@/content/pages/contact";
import { agence, filDAriane } from "@/lib/donnees-structurees";
import { joindre } from "@/lib/joindre";
import { metadonnees } from "@/lib/seo";
import { lisEquipe } from "@/lib/strapi/equipe";
import { lisPied } from "@/lib/strapi/pied";
import { lisReglages } from "@/lib/strapi/reglages";

const { nom, titre, description, coordonnees, formulaire } = pageContact;

export const generateMetadata = () => metadonnees({ adresse: "/contact", titre: nom, description });

export default async function PageContact() {
  const [reglages, pied, { gerant }] = await Promise.all([lisReglages(), lisPied(), lisEquipe()]);
  const { questions, adresse, fin } = formulaire;
  const contact = joindre(reglages);

  return (
    <Page donnees={[filDAriane({ texte: nom, href: "/contact" }), agence(reglages, pied)]}>
      <TitrePage titre={titre} variante="large" />
      <Section colle>
        <AvecAparte aparte={<Coordonnees {...coordonnees} personne={gerant} telephone={reglages.telephone} email={reglages.email} />}>
          <FormulaireContact
            questions={questions}
            adresse={adresse}
            fin={{ titre: fin.titre, texte: contact ? `${fin.texte} ${contact}.` : fin.texte }}
          />
        </AvecAparte>
      </Section>
    </Page>
  );
}
