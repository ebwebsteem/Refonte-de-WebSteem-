import type { Metadata } from "next";
import { Calendrier } from "@/components/formulaires/Calendrier";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { Section } from "@/components/ui/Section";
import { pageRendezVous } from "@/content/pages/rendez-vous";

const { nom, titre, intro, calendrier } = pageRendezVous;

export const metadata: Metadata = { title: nom, description: intro, alternates: { canonical: "/rendez-vous" } };

export default function PageRendezVous() {
  return (
    <Page>
      <TitrePage titre={titre} intro={intro} />
      <Section colle>
        <Calendrier {...calendrier} />
      </Section>
    </Page>
  );
}
