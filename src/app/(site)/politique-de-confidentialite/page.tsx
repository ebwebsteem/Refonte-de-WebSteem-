import { TexteLegal } from "@/components/sections/TexteLegal";
import { metadonneesLegales } from "@/lib/page";

const adresse = "/politique-de-confidentialite";

export const generateMetadata = () => metadonneesLegales(adresse);

export default function PageConfidentialite() {
  return <TexteLegal adresse={adresse} />;
}
