import type { Metadata } from "next";
import { TexteLegal } from "@/components/sections/TexteLegal";
import { cgv } from "@/content/legales/cgv";

const { nom, adresse } = cgv;

export const metadata: Metadata = {
  title: nom,
  description: `${nom} du site WebSteem.`,
  alternates: { canonical: adresse },
};

export default function PageCgv() {
  return <TexteLegal page={cgv} />;
}
