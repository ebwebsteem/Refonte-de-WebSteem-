import type { Metadata } from "next";
import { TexteLegal } from "@/components/sections/TexteLegal";
import { confidentialite } from "@/content/legales/politique-de-confidentialite";

const { nom, adresse } = confidentialite;

export const metadata: Metadata = {
  title: nom,
  description: `${nom} du site WebSteem.`,
  alternates: { canonical: adresse },
};

export default function PageConfidentialite() {
  return <TexteLegal page={confidentialite} />;
}
