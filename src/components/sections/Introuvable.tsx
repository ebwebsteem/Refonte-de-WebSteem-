import { pageIntrouvable } from "@/content/pages/introuvable";
import { Page } from "../structure/Page";
import { Lien } from "../ui/Lien";
import { Section } from "../ui/Section";
import { TitrePage } from "./TitrePage";

/** Contenu affiché quand l'adresse n'existe pas. */
export function Introuvable() {
  const { titre, lien } = pageIntrouvable;
  return (
    <Page>
      <TitrePage titre={titre} />
      <Section colle>
        <Lien href={lien.href}>{lien.texte}</Lien>
      </Section>
    </Page>
  );
}
