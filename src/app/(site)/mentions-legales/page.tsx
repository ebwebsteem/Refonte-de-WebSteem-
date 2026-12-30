import { TexteLegal } from "@/components/sections/TexteLegal";
import { agence } from "@/lib/donnees-structurees";
import { metadonneesLegales } from "@/lib/page";
import { lisPied } from "@/lib/strapi/pied";
import { lisReglages } from "@/lib/strapi/reglages";

const adresse = "/mentions-legales";

export const generateMetadata = () => metadonneesLegales(adresse);

export default async function PageMentionsLegales() {
  const [reglages, pied] = await Promise.all([lisReglages(), lisPied()]);
  return <TexteLegal adresse={adresse} donnees={[agence(reglages, pied, { complete: true })]} />;
}
