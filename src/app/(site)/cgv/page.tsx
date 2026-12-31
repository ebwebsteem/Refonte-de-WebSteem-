import { TexteLegal } from "@/components/sections/TexteLegal";
import { metadonneesLegales } from "@/lib/page";

const adresse = "/cgv";

export const generateMetadata = () => metadonneesLegales(adresse);

export default function PageCgv() {
  return <TexteLegal adresse={adresse} />;
}
