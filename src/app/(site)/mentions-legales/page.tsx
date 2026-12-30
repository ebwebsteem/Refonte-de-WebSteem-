import { TexteLegal } from "@/components/sections/TexteLegal";
import { mentionsLegales } from "@/content/legales/mentions-legales";
import { agence } from "@/lib/donnees-structurees";
import { metadonnees } from "@/lib/seo";

const { nom, adresse } = mentionsLegales;

export const generateMetadata = () =>
  metadonnees({ adresse, titre: nom, description: `${nom} du site WebSteem.` });

export default function PageMentionsLegales() {
  return <TexteLegal page={mentionsLegales} donnees={[agence({ complete: true })]} />;
}
