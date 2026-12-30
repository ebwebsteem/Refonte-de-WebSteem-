import { FormulaireContact } from "@/components/formulaires/FormulaireContact";
import { Coordonnees } from "@/components/sections/Coordonnees";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { AvecAparte } from "@/components/ui/AvecAparte";
import { Section } from "@/components/ui/Section";
import { pageContact } from "@/content/pages/contact";
import { agence, filDAriane } from "@/lib/donnees-structurees";
import { joindre } from "@/lib/joindre";
import { metadonneesPage } from "@/lib/page";
import { lisEquipe } from "@/lib/strapi/equipe";
import { lisLiensOuverts } from "@/lib/strapi/ouverture";
import { lisTextes } from "@/lib/strapi/pages";
import { lisPied } from "@/lib/strapi/pied";
import { introuvable } from "@/lib/strapi/redirections";
import { lisReglages } from "@/lib/strapi/reglages";

const adresse = "/contact";

export const generateMetadata = () => metadonneesPage(adresse);

export default async function PageContact() {
  const { nom, titre, intro, encadre } = (await lisTextes(adresse)) ?? (await introuvable(adresse));
  const [reglages, pied, { gerant }, ouvert] = await Promise.all([
    lisReglages(),
    lisPied(),
    lisEquipe(),
    lisLiensOuverts(),
  ]);
  const { questions, adresse: intitule, fin } = pageContact.formulaire;
  const contact = joindre(reglages);

  return (
    <Page donnees={[filDAriane({ texte: nom, href: adresse }), agence(reglages, pied)]}>
      <TitrePage titre={titre} intro={intro} variante="large" />
      <Section colle>
        <AvecAparte
          aparte={
            <Coordonnees
              personne={gerant}
              titre={encadre.titre}
              telephone={reglages.telephone}
              email={reglages.email}
              bureaux={encadre.texte}
              lien={ouvert(encadre.lien)}
            />
          }
        >
          <FormulaireContact
            questions={questions}
            adresse={intitule}
            fin={{ titre: fin.titre, texte: contact ? `${fin.texte} ${contact}.` : fin.texte }}
          />
        </AvecAparte>
      </Section>
    </Page>
  );
}
