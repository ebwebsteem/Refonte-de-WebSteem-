import type { Metadata } from "next";
import { TexteLegal } from "@/components/sections/TexteLegal";
import { mentionsLegales } from "@/content/legales/mentions-legales";

const { nom, adresse } = mentionsLegales;

export const metadata: Metadata = {
  title: nom,
  description: `${nom} du site WebSteem.`,
  alternates: { canonical: adresse },
};

export default function PageMentionsLegales() {
  return <TexteLegal page={mentionsLegales} />;
}
