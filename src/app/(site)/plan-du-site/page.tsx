import { ColonnesLiens } from "@/components/sections/ColonnesLiens";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { pagePlan } from "@/content/pages/plan";
import { metadonnees } from "@/lib/seo";

const { nom, description, colonnes } = pagePlan;

export const generateMetadata = () => metadonnees({ adresse: "/plan-du-site", titre: nom, description });

export default function PagePlan() {
  return (
    <Page>
      <TitrePage titre={nom} />
      <ColonnesLiens colonnes={colonnes} />
    </Page>
  );
}
