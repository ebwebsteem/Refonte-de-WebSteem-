import { TexteLegal } from "@/components/sections/TexteLegal";
import { confidentialite } from "@/content/legales/politique-de-confidentialite";
import { metadonnees } from "@/lib/seo";

const { nom, adresse } = confidentialite;

export const generateMetadata = () =>
  metadonnees({ adresse, titre: nom, description: `${nom} du site WebSteem.` });

export default function PageConfidentialite() {
  return <TexteLegal page={confidentialite} />;
}
