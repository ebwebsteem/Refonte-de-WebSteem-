import type { Metadata } from "next";
import { ColonnesLiens } from "@/components/sections/ColonnesLiens";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { pagePlan } from "@/content/pages/plan";

const { nom, description, colonnes } = pagePlan;

export const metadata: Metadata = { title: nom, description, alternates: { canonical: "/plan-du-site" } };

export default function PagePlan() {
  return (
    <Page>
      <TitrePage titre={nom} />
      <ColonnesLiens colonnes={colonnes} />
    </Page>
  );
}
