import { TexteLegal } from "@/components/sections/TexteLegal";
import { cgv } from "@/content/legales/cgv";
import { metadonnees } from "@/lib/seo";

const { nom, adresse } = cgv;

export const generateMetadata = () =>
  metadonnees({ adresse, titre: nom, description: `${nom} du site WebSteem.` });

export default function PageCgv() {
  return <TexteLegal page={cgv} />;
}
