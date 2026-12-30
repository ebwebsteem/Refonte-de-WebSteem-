import { TexteLegal } from "@/components/sections/TexteLegal";
import { mentionsLegales } from "@/content/legales/mentions-legales";
import { agence } from "@/lib/donnees-structurees";
import { metadonnees } from "@/lib/seo";
import { lisPied } from "@/lib/strapi/pied";
import { lisReglages } from "@/lib/strapi/reglages";

const { nom, adresse } = mentionsLegales;

export const generateMetadata = () =>
  metadonnees({ adresse, titre: nom, description: `${nom} du site WebSteem.` });

export default async function PageMentionsLegales() {
  const [reglages, pied] = await Promise.all([lisReglages(), lisPied()]);
  return <TexteLegal page={mentionsLegales} donnees={[agence(reglages, pied, { complete: true })]} />;
}
