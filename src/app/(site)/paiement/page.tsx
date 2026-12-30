import { FormulaireAbonnement } from "@/components/formulaires/FormulaireAbonnement";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { AvecAparte } from "@/components/ui/AvecAparte";
import { Lien } from "@/components/ui/Lien";
import { Section } from "@/components/ui/Section";
import { pagePaiement } from "@/content/pages/paiement";
import { filDAriane } from "@/lib/donnees-structurees";
import { metadonnees } from "@/lib/seo";

const { nom, titre, intro, formulaire, explication } = pagePaiement;

export const generateMetadata = () => metadonnees({ adresse: "/paiement", titre: nom, description: intro });

export default function PagePaiement() {
  return (
    <Page donnees={[filDAriane({ texte: nom, href: "/paiement" })]}>
      <TitrePage titre={titre} intro={intro} />
      <Section colle>
        <AvecAparte
          aparte={
            <>
              <h2>{explication.titre}</h2>
              <p>{explication.texte}</p>
              <Lien href={explication.lien.href}>{explication.lien.texte}</Lien>
            </>
          }
        >
          <FormulaireAbonnement {...formulaire} />
        </AvecAparte>
      </Section>
    </Page>
  );
}
